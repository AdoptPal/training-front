import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { ModalsProvider } from '@mantine/modals'

import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <MantineProvider>
            <Notifications position="top-right" />
            <ModalsProvider>
                <App />
            </ModalsProvider>
        </MantineProvider>
    </StrictMode>
)
