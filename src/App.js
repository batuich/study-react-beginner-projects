import React from 'react';
import { Block } from './Block';
import './index.scss';

function App() {
	const [fromCurrency, setFromCurrency] = React.useState('USD');
	const [toCurrency, setToCurrency] = React.useState('EUR');
	const [fromValue, setFromValue] = React.useState(100);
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

	React.useEffect(() => {
		if (!rates[toCurrency] || !rates[fromCurrency]) return;
		const toValue = fromValue * (rates[toCurrency] / rates[fromCurrency]);
		setToValue(toValue);
	}, [fromValue, fromCurrency, toCurrency, rates]);

	return (
		<div className="App">
			<Block value={fromValue} currency={fromCurrency} onChangeCurrency={setFromCurrency} onChangeValue={ (val) => {setFromValue(val);} } />
			<Block value={toValue} currency={toCurrency} onChangeCurrency={setToCurrency} onChangeValue={ (val) => {setToValue(val);} } />
		</div>
	);
}

export default App;
