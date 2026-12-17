import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BookModel } from '../../models/BookModel';
import { getRandomInt } from '../../utils/getRandomInt';


type TBooksState = {
  booksArr: Array<BookModel>;
};

const initialState: TBooksState = {
  booksArr: [ // лучше назвать initialState
    {
      id: getRandomInt(),
      title: 'а зори здесь тихие'
    },
    {
      id: getRandomInt(),
      title: 'преступление и наказание'
    },
    {
      id: getRandomInt(),
      title: 'доктор живаго'
    },
  ]
};

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    addBook: (state, action: PayloadAction<BookModel>) => {
      state.booksArr.push(action.payload);
    },
    deleteBook: (state, action: PayloadAction<number>) => {
      state.booksArr = state.booksArr.filter(book => book.id !== action.payload)
    }
  }
});

export const { addBook, deleteBook } = bookSlice.actions;
export const bookReducer = bookSlice.reducer;