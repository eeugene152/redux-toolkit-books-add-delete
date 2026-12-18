import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { BookModel } from '../../models/BookModel';

type TBooksState = {
  booksArr: Array<BookModel>;
};

const initialState: TBooksState = {
  booksArr: [
    {
      id: nanoid(),
      title: 'а зори здесь тихие'
    },
    {
      id: nanoid(),
      title: 'преступление и наказание'
    },
    {
      id: nanoid(),
      title: 'доктор живаго'
    },
  ]
};

type BookDataNoId = Omit<BookModel, 'id'>;

export const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    addBook: {
      reducer: (state, action: PayloadAction<BookModel>) => {
        state.booksArr.push(action.payload);
      },
      prepare: (bookData: BookDataNoId) => {
        return {
          payload: {
            ...bookData, // перенесет все новые поля
            id: nanoid(), // добавляем id
          }
        }
      }
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.booksArr = state.booksArr.filter(book => book.id !== action.payload)
    }
  },
  selectors: {
    getBooks: (state) => state.booksArr
  }
});

export const { addBook, deleteBook } = bookSlice.actions;
export const bookReducer = bookSlice.reducer;
export const { getBooks } = bookSlice.selectors;