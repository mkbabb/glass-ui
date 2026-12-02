# WebKit source read for the iOS rows

All lines are at WebKit `main` ca5e33a44463c8231311ddfb00a7290ab6771143 (fetched 2026-12-01 from github.com/WebKit/WebKit). This is WebKit's source, not Safari's: the toolbar, its animation and its tap handling are MobileSafari's, which is not public. What follows is what the web process does with what the UI process sends it.

## The page's resize event and layout while the visible rect changes

`Source/WebKit/WebProcess/WebPage/Cocoa/WebPageCocoa.mm`, `WebPage::updateVisibleContentRects` (from line 4327), which takes each visible-rect update the UI process sends while the page scrolls or its obscured insets (the bars) change:

```cpp
4564    bool shouldPerformLayout = m_isInStableState && !isChangingObscuredInsetsInteractively;
4575    frameView->setLayoutViewportOverrideRect(LayoutRect(layoutViewportRect), shouldPerformLayout ? LocalFrameView::TriggerLayoutOrNot::Yes : LocalFrameView::TriggerLayoutOrNot::No);
4590    if (!isChangingObscuredInsetsInteractively)
4591        frameView->setCustomSizeForResizeEvent(expandedIntSize(visibleContentRectUpdateInfo.unobscuredRectInScrollViewCoordinates().size()));
4605        if (isChangingObscuredInsetsInteractively) {
4607            layerAction = ScrollingLayerPositionAction::SetApproximate;
4608        } else if (!m_isInStableState) {
4610            layerAction = ScrollingLayerPositionAction::SetApproximate;
```

`Source/WebKit/Shared/VisibleContentRectUpdateInfo.h:56-62` names what makes an update unstable: `ScrollViewInteracting`, `ScrollViewAnimatedScrollOrZoom`, `ScrollViewRubberBanding`, `ChangingObscuredInsetsInteractively`.

`Source/WebCore/page/LocalFrameView.cpp`: `setCustomSizeForResizeEvent` (7007) calls `scheduleResizeEventIfNeeded` (5247), which returns when the size is unchanged (5263) and otherwise queues the window's `resize` event (5293, `document->setNeedsDOMWindowResizeEvent()`).

`Source/WebKit/WebProcess/WebPage/ios/WebPageIOS.mm`, `WebPage::dynamicViewportSizeUpdate` (3039), sets the same size at 3228.

Read together:

- Every update whose unobscured size changed queues a `resize` for the page, except while the insets change interactively (the bar dragged by a scroll). A bar that animates after a tap is not the interactive case, so a page can see a `resize` on each update of that animation. How many updates Safari sends for it is Safari's and is read on the phone.
- On an unstable update WebKit sets the new layout viewport without laying out, and the scrolling tree places fixed layers approximately (`SetApproximate`). Layout follows on the stable update.
- A page script that reads layout (`getComputedStyle`, `getBoundingClientRect`) inside a `resize` handler forces that layout on the update itself, against the viewport WebKit had chosen not to lay out yet.

## The tap that becomes a hover

`Source/WebCore/page/cocoa/ContentChangeObserver.cpp` (moved from `page/ios/` in WebKit b3ac1f034869, 2026-02-11; gated on `ENABLE_CONTENT_CHANGE_OBSERVER`, an iOS feature), which decides after a tap's synthetic `mouseover`/`mouseenter`/`mousemove` whether to send the click:

```cpp
60  static const Seconds maximumDelayForTimers { 400_ms };
61  static const Seconds maximumDelayForTransitions { 300_ms };
299         return propertyId == CSSPropertyID::Left || propertyId == CSSPropertyID::Opacity;
399     if (timeout > maximumDelayForTimers || !singleShot)
```

A single-shot timer of 400 ms or less, or a `left` or `opacity` transition of 300 ms or less, started by those mouse events is watched; if it makes hidden, clickable content visible, WebKit treats the tap as a hover and sends no click. Playwright's WebKit is a macOS build and has no such observer, so no witness here can show it.
