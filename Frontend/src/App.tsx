import SignIn from './SignIn'
import SignUp from './SignUp'
import './App.css'

function App() {
  return window.location.pathname === '/signin' ? <SignIn /> : <SignUp />
}

export default App
