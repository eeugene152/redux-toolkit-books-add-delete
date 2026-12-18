import './styles.css'
import { BookItem } from '../BookItem/BookItem';
import type { BookModel } from '../../models/BookModel';
import { useAppSelector } from '../../services/hooks';
import { getBooks } from '../../services/slices/bookSlice';


export const BookList = () => {
  const books = useAppSelector(getBooks)
  return (
    <ul className='book-list'>
      { books.map((book: BookModel) =>
        <BookItem
          key={book.id}
          book={book}
        />
      ) }
    </ul>
  )
}