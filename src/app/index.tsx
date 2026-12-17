import './styles.css';
import { BookInput } from '../components/BookInput/BookInput';
import { BookList } from '../components/BookList/BookList';


export const App = () => {
  return (
    <div className='container'>
      <div className='main-block'>
        <BookInput />
        <BookList />
      </div>
    </div>
  )
}