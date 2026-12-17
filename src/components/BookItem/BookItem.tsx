import './styles.css'
import type { BookModel } from '../../models/BookModel';
import { deleteBook } from '../../services/slices/bookSlice';
import { useAppDispatch } from '../../services/hooks';


interface BookItemProps {
  book: BookModel,
}

export const BookItem = ({ book }: BookItemProps) => {
  const { id, title } = book;
  const dispatch = useAppDispatch();

  const onDeleteBook = () => {
    dispatch(deleteBook(id))
  }

  return (
    <li className='book-item'>
      <div className='book-title'>
        {title}
      </div>
      <button className='book-delete-button' onClick={onDeleteBook}>
        удалить книгу
      </button>
    </li>
  )
}