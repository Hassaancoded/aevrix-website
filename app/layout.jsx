import './globals.css';

export const metadata = {
    title: 'AEVRIX',
    description: 'Build for the ai era.',
    icons: {
        icon: 'https://res.cloudinary.com/ss13nsfm/image/upload/f_auto,q_auto/IMG_0930_1_asc1ep',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
