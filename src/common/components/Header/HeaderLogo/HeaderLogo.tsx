import Image from 'next/image';
import { useTranslations } from 'next-intl';
import styles from './HeaderLogo.module.css';

export function HeaderLogo() {
    const t = useTranslations('app.header');

    return (
        <div className={styles.headerLogo}>
            <Image width={40} height={40} src='/images/logo.svg' alt='Main Logo' />
            <div>{t('title')}</div>
        </div>
    );
}
