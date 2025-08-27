import Link from 'next/link';
import NextImage from 'next/image';
import { Image, NavLink } from '@mantine/core';
import styles from './HeaderLink.module.css';

type HeaderLinkProps = {
    href: string;
    label: string;
    icon: string;
};

export function HeaderLink({ href, label, icon }: HeaderLinkProps) {
    const iconImage = <Image component={NextImage} width={20} height={20} src={icon} alt={`${label} Logo`} />;

    return (
        <NavLink
            w='auto'
            variant='subtle'
            classNames={{ root: styles.root }}
            component={Link}
            href={href}
            leftSection={iconImage}
            label={label}
        />
    );
}
