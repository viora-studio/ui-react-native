import { cn } from '@/lib/utils';
import * as AvatarPrimitive from '@rn-primitives/avatar';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        'relative flex size-8 shrink-0 overflow-hidden rounded-full border border-border',
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image className={cn('aspect-square size-full', className)} {...props} />;
}

function AvatarFallback({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const depthId = `depth-${uid}`;
  const highlightId = `highlight-${uid}`;
  const rimId = `rim-${uid}`;

  const depthTop = isDark ? 0.1 : 0.3;
  const depthBottom = isDark ? 0.3 : 0.15;
  const highlightTop = isDark ? 0.15 : 0.4;
  const rimBottom = isDark ? 0.25 : 0.12;

  return (
    <AvatarPrimitive.Fallback
      className={cn(
        'relative bg-muted text-muted-foreground flex size-full flex-row items-center justify-center overflow-hidden rounded-full text-sm',
        className
      )}
      {...props}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id={depthId} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={depthTop} />
              <Stop offset="0.5" stopColor="#ffffff" stopOpacity={0} />
              <Stop offset="1" stopColor="#000000" stopOpacity={depthBottom} />
            </LinearGradient>

            <LinearGradient id={highlightId} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={highlightTop} />
              <Stop offset="1" stopColor="#ffffff" stopOpacity={0} />
            </LinearGradient>

            <LinearGradient id={rimId} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0.85" stopColor="#000000" stopOpacity={0} />
              <Stop offset="1" stopColor="#000000" stopOpacity={rimBottom} />
            </LinearGradient>
          </Defs>

          <Rect width="100%" height="100%" fill={`url(#${depthId})`} />
          <Rect width="100%" height="50%" fill={`url(#${highlightId})`} />
          <Rect width="100%" height="100%" fill={`url(#${rimId})`} />
        </Svg>
      </View>
      {children}
    </AvatarPrimitive.Fallback>
  );
}

export { Avatar, AvatarFallback, AvatarImage };
