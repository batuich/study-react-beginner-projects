import React from 'react';
import { Block } from './Block';
import './index.scss';

function App() {
	const [fromCurrency, setFromCurrency] = React.useState('USD');
	const [toCurrency, setToCurrency] = React.useState('EUR');
	const [fromValue, setFromValue] = React.useState(0);
	const [toValue, setToValue] = React.useState(0);
	const [rates, setRates] = React.useState({});

	React.useEffect(() => {
		fetch('https://api.frankfurter.dev/v1/latest?base=USD')
			.then((res) => res.json())
			.then((data) => {
				let rates = data.rates;
				rates['USD'] = 1;
				setRates(rates);
				console.log(rates); // Optional: log the fetched data
			})
			.catch((err) => {
				console.error('Error fetching rates:', err);
			});
	}, []);

	const fromValueChange = (value) => {
		let toValue = 0;
		toValue = value * rates[toCurrency];
		setToValue(toValue);
		setFromValue(value);
	}

	const toValueChange = (value) => {
		let fromValue = 0;
		fromValue = value / rates[fromCurrency];
		setFromValue(fromValue);
		setToValue(value);
	}

	return (
		<div className="App">
			<Block value={fromValue} currency={fromCurrency} onChangeCurrency={setFromCurrency} onChangeValue={fromValueChange} />
			<Block value={toValue} currency={toCurrency} onChangeCurrency={setToCurrency} onChangeValue={toValueChange} />
		</div>
	);
}

export default App;
