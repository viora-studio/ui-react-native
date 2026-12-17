import { cn } from '@/lib/utils';
import * as AvatarPrimitive from '@rn-primitives/avatar';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      className={cn('relative flex size-8 shrink-0 overflow-hidden rounded-full border border-border', className)}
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
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        'relative bg-muted text-muted-foreground flex size-full flex-row items-center justify-center overflow-hidden rounded-full text-sm',
        className
      )}
      {...props}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill} className="dark:hidden">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="depth" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={0.3} />
              <Stop offset="0.5" stopColor="#ffffff" stopOpacity={0} />
              <Stop offset="1" stopColor="#000000" stopOpacity={0.15} />
            </LinearGradient>
            <LinearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={0.4} />
              <Stop offset="1" stopColor="#ffffff" stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#depth)" />
          <Rect width="100%" height="50%" fill="url(#highlight)" />
        </Svg>
      </View>
      <View pointerEvents="none" style={StyleSheet.absoluteFill} className="hidden dark:flex">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="darkDepth" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={0.1} />
              <Stop offset="0.5" stopColor="#ffffff" stopOpacity={0} />
              <Stop offset="1" stopColor="#000000" stopOpacity={0.3} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#darkDepth)" />
        </Svg>
      </View>
      {children}
    </AvatarPrimitive.Fallback>
  );
}

export { Avatar, AvatarFallback, AvatarImage };
