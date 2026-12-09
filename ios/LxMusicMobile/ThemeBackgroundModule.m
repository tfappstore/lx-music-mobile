#import "ThemeBackgroundModule.h"
#import <UIKit/UIKit.h>
#import "AppDelegate.h"

// Renders the theme background image + translucent veil at window level so it
// also shows through the status bar area, which the RNN root view never covers.
@implementation ThemeBackgroundModule

RCT_EXPORT_MODULE(ThemeBackgroundModule)

static UIView *sBackdropView = nil;
static UIImageView *sImageView = nil;
static UIView *sVeilView = nil;

static UIColor *colorFromCSSString(NSString *colorStr)
{
  if (!colorStr.length) return nil;
  NSString *trimmed = [[colorStr stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet] lowercaseString];

  if ([trimmed hasPrefix:@"rgba("] || [trimmed hasPrefix:@"rgb("]) {
    BOOL hasAlpha = [trimmed hasPrefix:@"rgba("];
    NSRange openRange = [trimmed rangeOfString:@"("];
    NSRange closeRange = [trimmed rangeOfString:@")" options:NSBackwardsSearch];
    if (openRange.location != NSNotFound && closeRange.location != NSNotFound && closeRange.location > openRange.location) {
      NSString *inner = [trimmed substringWithRange:NSMakeRange(openRange.location + 1, closeRange.location - openRange.location - 1)];
      NSArray<NSString *> *parts = [inner componentsSeparatedByString:@","];
      if ((hasAlpha && parts.count == 4) || (!hasAlpha && parts.count == 3)) {
        CGFloat r = [parts[0] doubleValue] / 255.0;
        CGFloat g = [parts[1] doubleValue] / 255.0;
        CGFloat b = [parts[2] doubleValue] / 255.0;
        CGFloat a = hasAlpha ? [parts[3] doubleValue] : 1.0;
        return [UIColor colorWithRed:fmax(0.0, fmin(1.0, r))
                               green:fmax(0.0, fmin(1.0, g))
                                blue:fmax(0.0, fmin(1.0, b))
                               alpha:fmax(0.0, fmin(1.0, a))];
      }
    }
    return nil;
  }

  if ([trimmed hasPrefix:@"#"]) {
    NSString *hex = [trimmed substringFromIndex:1];
    unsigned long long value = 0;
    if (![[NSScanner scannerWithString:hex] scanHexLongLong:&value]) return nil;
    if (hex.length == 3) {
      CGFloat r = ((value & 0xF00) >> 8) / 15.0;
      CGFloat g = ((value & 0x0F0) >> 4) / 15.0;
      CGFloat b = (value & 0x00F) / 15.0;
      return [UIColor colorWithRed:r green:g blue:b alpha:1.0];
    }
    if (hex.length == 6) {
      CGFloat r = ((value & 0xFF0000) >> 16) / 255.0;
      CGFloat g = ((value & 0x00FF00) >> 8) / 255.0;
      CGFloat b = (value & 0x0000FF) / 255.0;
      return [UIColor colorWithRed:r green:g blue:b alpha:1.0];
    }
    if (hex.length == 8) {
      CGFloat r = ((value & 0xFF000000) >> 24) / 255.0;
      CGFloat g = ((value & 0x00FF0000) >> 16) / 255.0;
      CGFloat b = ((value & 0x0000FF00) >> 8) / 255.0;
      CGFloat a = (value & 0x000000FF) / 255.0;
      return [UIColor colorWithRed:r green:g blue:b alpha:a];
    }
  }

  return nil;
}

+ (UIWindow *)mainWindow
{
  AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
  return appDelegate.window;
}

+ (void)ensureViewsInWindow:(UIWindow *)window
{
  if (!sBackdropView) {
    sBackdropView = [[UIView alloc] init];
    sBackdropView.backgroundColor = UIColor.clearColor;
    sBackdropView.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
  }
  if (!sImageView) {
    sImageView = [[UIImageView alloc] init];
    sImageView.contentMode = UIViewContentModeScaleAspectFill;
    sImageView.clipsToBounds = YES;
    sImageView.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
  }
  if (!sVeilView) {
    sVeilView = [[UIView alloc] init];
    sVeilView.backgroundColor = UIColor.clearColor;
    sVeilView.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
  }
  if (sBackdropView.superview != window) {
    [window insertSubview:sBackdropView atIndex:0];
  }
  if (sImageView.superview != window) {
    [window insertSubview:sImageView atIndex:1];
  }
  if (sVeilView.superview != window) {
    [window insertSubview:sVeilView atIndex:2];
  }
  sBackdropView.frame = window.bounds;
  sImageView.frame = window.bounds;
  sVeilView.frame = window.bounds;
}

RCT_EXPORT_METHOD(setThemeBackground:(NSString *)image
                  veilColor:(NSString *)color
                  baseColor:(NSString *)baseColor
                  imageAlpha:(nonnull NSNumber *)imageAlpha)
{
  dispatch_async(dispatch_get_main_queue(), ^{
    UIWindow *window = [ThemeBackgroundModule mainWindow];
    if (!window) return;
    [ThemeBackgroundModule ensureViewsInWindow:window];

    UIImage *img = nil;
    if (image.length) {
      if ([NSFileManager.defaultManager fileExistsAtPath:image]) {
        img = [UIImage imageWithContentsOfFile:image];
      } else {
        NSString *path = [[NSBundle mainBundle] pathForResource:[image stringByDeletingPathExtension] ofType:[image pathExtension]];
        if (path) img = [UIImage imageWithContentsOfFile:path];
      }
    }
    BOOL hasImage = (img != nil);
    sBackdropView.backgroundColor = hasImage ? (colorFromCSSString(baseColor) ?: UIColor.clearColor) : UIColor.clearColor;
    sBackdropView.hidden = !hasImage;
    sImageView.image = img;
    sImageView.alpha = fmax(0.0, fmin(1.0, imageAlpha.doubleValue));
    sImageView.hidden = !hasImage;
    sVeilView.backgroundColor = hasImage ? (colorFromCSSString(color) ?: UIColor.clearColor) : UIColor.clearColor;
  });
}

@end
