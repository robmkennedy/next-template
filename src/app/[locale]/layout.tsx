import React, { PropsWithChildren } from 'react';
import { MantineProvider } from '@mantine/core';
import { NextIntlClientProvider } from 'next-intl';
import { Header } from '@common/components/Header/Header';
import { theme } from '@styles/theme';
import '@styles/main.css';
import { App } from '@common/components/App/App';

export default function RootLayout({ children }: PropsWithChildren) {
    return (
        <html>
            <body>
                <NextIntlClientProvider>
                    <MantineProvider theme={theme}>
                        <App>{children}</App>
                        <main>{children}</main>
                        <footer>Footer</footer>
                    </MantineProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
