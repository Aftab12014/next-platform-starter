import Link from 'next/link';

const navItems = [
    { linkText: 'Home', href: '#' },
    { linkText: 'About', href: '#about' },
    { linkText: 'Education', href: '#education' },
    { linkText: 'Skills', href: '#skills' },
    { linkText: 'Projects', href: '#projects' },
    { linkText: 'Contact', href: '#contact' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-8 sm:pt-8 md:pb-12">
            <Link href="/" className="text-xl font-bold text-primary no-underline hover:opacity-100">
                Aftab Ahmed
            </Link>
            {!!navItems?.length && (
                <ul className="flex flex-wrap gap-x-2 gap-y-1 ml-auto">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <Link
                                href={item.href}
                                className="inline-flex px-2 py-1 sm:px-3 sm:py-2 text-sm text-gray-300 hover:text-primary transition-colors"
                            >
                                {item.linkText}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
}
