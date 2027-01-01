export default function Photo({
    image,
    alt,
    className = '',
    pictureClassName = 'block h-full w-full',
    sizes = '(min-width: 1024px) 50vw, 100vw',
    priority = false,
}) {
    if (!image) {
        return null;
    }

    return (
        <picture className={pictureClassName}>
            {image.srcset ? (
                <source type="image/webp" srcSet={image.srcset} sizes={sizes} />
            ) : null}
            <img
                src={image.jpeg}
                alt={alt ?? image.alt ?? ''}
                width={image.width}
                height={image.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : 'auto'}
                className={className}
            />
        </picture>
    );
}
