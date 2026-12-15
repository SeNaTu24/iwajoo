import * as React from "react";
import { Route, Switch, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SkipLink } from "@/components/layout/SkipLink";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useRouteScroll } from "@/lib/hooks/useRouteScroll";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Events from "@/pages/Events";
import Resources from "@/pages/Resources";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Join from "@/pages/Join";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/not-found";

/**
 * The shell lives outside the router so the header and footer never remount on
 * navigation. Focus moves to <main> on route change so keyboard and screen
 * reader users land on the new page rather than back at the header.
 *
 * The site is light-only. There is no theme provider and no theme class to
 * toggle, so the palette cannot be switched at runtime or picked up from a
 * previous visit's stored preference.
 *
 * Routes are imported eagerly on purpose: React.lazy here suspends on a
 * synchronous router update, which replaces the page with a loading state on
 * every navigation. For nine routes the extra bytes are the better trade.
 */
function Shell() {
  const [location] = useLocation();
  const mainRef = React.useRef<HTMLElement>(null);
  const hasMounted = React.useRef(false);

  useRouteScroll();

  React.useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [location]);

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/programs" component={Programs} />
          <Route path="/events" component={Events} />
          <Route path="/resources" component={Resources} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/join" component={Join} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider delayDuration={200}>
        <Shell />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
