import { useState } from 'react';
import type { SubmitEvent, ChangeEvent } from 'react';
import { addBook } from '../../services/slices/bookSlice';
import { useAppDispatch } from '../../services/hooks';
import'./styles.css';
import type { BookModel } from '../../models/BookModel';


const initialForm: Omit<BookModel, 'id'> = {
  title: '',
  // author: ''  (как пример)
}

export const BookInput = () => {
  const [formData, setFormData] = useState(initialForm);
  const dispatch = useAppDispatch();

  // обновление локального текста инпута (символ за символом)
  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onAddBook = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(formData.title.trim() !== '') {
      dispatch(addBook(formData)); // отсылаем новую книгу в слайс
      setFormData(initialForm) // очищаем форму перед отправкой
    }
  }
  return (
    <form onSubmit={onAddBook} className='new-book-form'>
      <input
        type='text'
        name='title' // <-- Ключ должен совпадать с полем в formData!
        className='title-book-input'
        placeholder='введите название книги ...'
        onChange={onInputChange}
        value={formData.title}
      />
      <button type='submit' className='new-book-submit-button'>
        добавить книгу
      </button>
    </form>
  )
}