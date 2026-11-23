'use client';

import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { formatImageUrl } from '@/lib/image-url';

export default function TeacherPhoto({
    slug,
    className,
    iconClassName,
    alt = 'Teacher',
}: {
    slug?: string | null;
    className?: string;
    iconClassName?: string;
    alt?: string;
}) {
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [slug]);

    const imageUrl = formatImageUrl(slug);

    if (!imageUrl || hasError) {
        return (
            <span
                className={cn(
                    'flex items-center justify-center bg-muted text-muted-foreground',
                    className ?? 'size-10 rounded-full',
                )}
            >
                <Icon icon="mdi:account" className={iconClassName ?? 'size-5'} />
            </span>
        );
    }

    return (
        <img
            src={imageUrl}
            alt={alt}
            className={cn('object-cover', className ?? 'size-10 rounded-full')}
            onError={() => setHasError(true)}
            loading="lazy"
        />
    );
}
