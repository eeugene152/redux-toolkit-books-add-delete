import { useState } from 'react';
import type { SubmitEvent, ChangeEvent } from 'react';
import { addBook } from '../../services/slices/bookSlice';
import { getRandomInt } from '../../utils/getRandomInt';
import { useAppDispatch } from '../../services/hooks';
import'./styles.css';


export const BookInput = () => {
  const [bookTitle, setBookTitle] = useState<string>(''); // это свое состояние формы
  const dispatch = useAppDispatch();

  // обновление локального текста инпута (символ за символом)
  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBookTitle(e.target.value);
  };

  const onAddBook = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(bookTitle.trim() !== '') {
      setBookTitle('') // очищаем форму перед отправкой
      const newBookObj = {
        id: getRandomInt(),
        title: bookTitle,
      };
      dispatch(addBook(newBookObj));
    }
  }
  return (
    <form onSubmit={onAddBook} className='new-book-form'>
      <input
        type='text'
        className='title-book-input'
        placeholder='введите название книги ...'
        onChange={onInputChange}
        value={bookTitle}
      />
      <button type='submit' className='new-book-submit-button'>
        добавить книгу
      </button>
    </form>
  )
}