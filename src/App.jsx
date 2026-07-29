import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Navbar from './components/Navbar'
import Header from './components/Header'
import Client from './components/Client'
import Community from './components/Community'
import Pixelgrade from './components/Pixelgrade'

function App() {
	const [count, setCount] = useState(0)

	return (
		<>
			<Navbar />
			<Header />
			<Client />
			<Community />
			<Pixelgrade />
		</>
	)
}

export default App
