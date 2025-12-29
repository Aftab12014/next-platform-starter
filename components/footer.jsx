export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="pt-12 pb-8 sm:pt-16 sm:pb-12 border-t border-neutral-800">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                <p>&copy; {currentYear} Vairagkar Aftab Ahmed. All rights reserved.</p>
                <div className="flex gap-4">
                    <a
                        href="mailto:vairagkaraftab@gmail.com"
                        className="hover:text-primary transition-colors"
                    >
                        Email
                    </a>
                    <a
                        href="tel:+917745075728"
                        className="hover:text-primary transition-colors"
                    >
                        Phone
                    </a>
                </div>
            </div>
        </footer>
    );
}
