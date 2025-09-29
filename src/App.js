import React from 'react';
import { Collection } from './Collection.jsx';
import './index.scss';

const catregorys = [
	{ "name": "Все" },
	{ "name": "Море" },
	{ "name": "Горы" },
	{ "name": "Архитектура" },
	{ "name": "Города" }
]

function App() {

	const [catregoryId, setCategoryId] = React.useState(0);
	const [page, setPage] = React.useState(1);
	const [isLoading, setIsLoading] = React.useState(true);
	const [searchValue, setSearchValue] = React.useState('');
	const [collections, setCollections] = React.useState([]);

	React.useEffect(() => {
		setIsLoading(true);

		const category = catregoryId ? `category=${catregoryId}` : '';
		const pageNum = `page=${page}`;
		const limit = `limit=4`;

		fetch(`https://68da65f123ebc87faa2ffdb5.mockapi.io/photo_gallery?${pageNum}&${limit}&${category}`)
			.then((res) => res.json())
			.then((json) => {
				console.log(json);
				setCollections(json);
			})
			.catch((err) => {
				console.warn(err);
				alert('Ошибка при получении данных');
			})
			.finally(() => setIsLoading(false));
	}, [catregoryId, page]);

	return (
		<div className="App">
			<h1>Моя коллекция фотографий</h1>
			<div className="top">
				<ul className="tags">
					{
						catregorys.map((obj, i) => (
							<li
								key={i}
								onClick={() => setCategoryId(i)}
								className={catregoryId === i ? 'active' : ''}
							>{obj.name}</li>
						))
					}
					{/* <li className="active">Все</li> */}
				</ul>
				<input
					value={searchValue}
					onChange={(e) => setSearchValue(e.target.value)}
					className="search-input"
					placeholder="Поиск по названию"
				/>
			</div>
			<ul className="pagination">
				{
					[...Array(5)].map((_, i) => (
						<li
							key={i}
							onClick={() => setPage(i + 1)}
							className={page === i + 1 ? 'active' : ''}
						>{i + 1}</li>
					))
				}
			</ul>

			<div className="content">
				{isLoading ? (<h2> Идет загрузка...</h2>) : (

					collections.filter(obj => obj.name.toLowerCase().includes(searchValue.toLowerCase())
					).
						map((obj) => (
							<Collection
								key={obj.id}
								name={obj.name}
								images={obj.photos}
							/>)
						)

				)}
			</div>
			<ul className="pagination">
				{
					[...Array(5)].map((_, i) => (
						<li
							key={i}
							onClick={() => setPage(i + 1)}
							className={page === i + 1 ? 'active' : ''}
						>{i + 1}</li>
					))
				}
			</ul>
		</div>
	);
}

export default App;
