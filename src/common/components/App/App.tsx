import { type PropsWithChildren } from 'react';
import { Main } from '@common/components/Main/Main';
import { Header } from '@common/components/Header/Header';
import { Footer } from '@common/components/Footer/Footer';

export function App({ children }: PropsWithChildren) {
    return (
        <>
            <Header />
            <Main>{children}</Main>
            <Footer />
        </>
    );
}
