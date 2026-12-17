import './styles.css'
import { BookItem } from '../BookItem/BookItem';
import type { BookModel } from '../../models/BookModel';
import { useAppSelector } from '../../services/hooks';


export const BookList = () => {
  const books = useAppSelector((state) => state.booksSt)
  return (
    <ul className='book-list'>
      { books.booksArr.map((book: BookModel) =>
        <BookItem
          key={book.id}
          book={book}
        />
      ) }
    </ul>
  )
}