import React from 'react';
import { Block } from './Block';
import './index.scss';

function App() {
	const baseCurrency = 'USD';
	const [fromCurrency, setFromCurrency] = React.useState('USD');
	const [toCurrency, setToCurrency] = React.useState('EUR');
	const [fromValue, setFromValue] = React.useState(0);
	const [toValue, setToValue] = React.useState(0);
	const [rates, setRates] = React.useState({});

	React.useEffect(() => {
		fetch(`https://api.frankfurter.dev/v1/latest?base=${fromCurrency}`)
			.then((res) => res.json())
			.then((data) => {
				let rates = data.rates;
				rates[baseCurrency] = 1;
				setRates(rates);
			})
			.catch((err) => {
				console.error('Error fetching rates:', err);
			});
	}, [fromCurrency]);

	// Update toValue when fromCurrency, toCurrency, rates, or fromValue changes
	React.useEffect(() => {
		if (rates[toCurrency] !== undefined) {
			setToValue(Number(fromValue) * rates[toCurrency]);
		}
	}, [fromCurrency, toCurrency, rates, fromValue]);

	const fromValueChange = (value) => {
		setFromValue(value);
		if (rates[toCurrency] !== undefined) {
			setToValue(Number(value) * rates[toCurrency]);
		}
	};

	const toValueChange = (value) => {
		setToValue(value);
		if (rates[toCurrency] !== undefined) {
			setFromValue(Number(value) / rates[toCurrency]);
		}
	};

	const handleFromCurrencyChange = (cur) => {
		setFromCurrency(cur);
		// fromValue is preserved, toValue will update via useEffect
	};

	const handleToCurrencyChange = (cur) => {
		// When changing the "to" currency, keep toValue and update fromValue accordingly
		setToCurrency(cur);
		if (rates[cur] !== undefined) {
			setFromValue(Number(toValue) / rates[cur]);
		}
	};

	return (
		<div className="App">
			<Block
				value={fromValue}
				currency={fromCurrency}
				onChangeCurrency={handleFromCurrencyChange}
				onChangeValue={fromValueChange}
			/>
			<Block
				value={toValue}
				currency={toCurrency}
				onChangeCurrency={handleToCurrencyChange}
				onChangeValue={toValueChange}
			/>
		</div>
	);
}

export default App;
