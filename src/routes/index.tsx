import { createBrowserRouter, Navigate } from 'react-router-dom'
import BooksList from '@/pages/BooksList'
import BookDetail from '@/pages/BookDetail'
import AddBook from '@/pages/AddBook'
import { ROUTES } from './paths'

export const router = createBrowserRouter([
    { path: ROUTES.HOME, element: <Navigate to={ROUTES.BOOKS} replace /> },
    { path: ROUTES.BOOKS, element: <BooksList /> },
    { path: ROUTES.ADD_BOOK, element: <AddBook /> },
    { path: ROUTES.BOOK_DETAIL, element: <BookDetail /> },
])
