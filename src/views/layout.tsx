import type { FC, PropsWithChildren } from 'hono/jsx';

type LayoutProps = PropsWithChildren<{
    title?: string;
    bodyClass?: string;
    scripts?: string[];
}>;

export const Layout: FC<LayoutProps> = ({ title = 'Solutions', bodyClass = '', scripts = [], children }) => (
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>{title}</title>
            <link rel="stylesheet" href="/public/css/output.css" />
            {scripts.map((src) => (
                <script key={src} src={src} defer />
            ))}
        </head>
        <body class={bodyClass}>
            {children}
        </body>
    </html>
);