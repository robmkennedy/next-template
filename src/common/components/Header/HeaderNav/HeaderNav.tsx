import { HeaderLink } from '@common/components/Header/HeaderNav/HeaderLink/HeaderLink';
import { useTranslations } from 'next-intl';
import styles from './HeaderNav.module.css';

export function HeaderNav() {
    const t = useTranslations('app.header.nav');

    return (
        <div className={`${styles.headerNav} mantine-visible-from-sm`}>
            <HeaderLink href={'/search'} icon={'/images/search.svg'} label={t('search')} />
            <HeaderLink href={'/items'} icon={'/images/items.svg'} label={t('items')} />
            <HeaderLink href={'/charts'} icon={'/images/charts.svg'} label={t('charts')} />
            <HeaderLink href={'/about'} icon={'/images/about.svg'} label={t('about')} />
        </div>
    );
}
