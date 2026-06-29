import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import Layout from "./components/Layout";
import FloatingButtons from "@/components/FloatingButtons";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import ExitIntent from "@/components/ExitIntent";
import CookieConsent from "@/components/CookieConsent";

// Eager load most-visited pages
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Contact from "./pages/Contact";

// Lazy load less-critical pages
const Resources = lazy(() => import("./pages/Resources"));
const ResourceDetail = lazy(() => import("./pages/Resources").then(m => ({ default: m.ResourceDetail })));
const Placements = lazy(() => import("./pages/Placements"));
const Entities = lazy(() => import("./pages/Entities"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Location = lazy(() => import("./pages/Location"));
const LocationCourse = lazy(() => import("./pages/LocationCourse"));
const Comparison = lazy(() => import("./pages/Comparison"));
const ComparisonIndex = lazy(() => import("./pages/ComparisonIndex"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const Legal = lazy(() => import("./pages/Legal"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[40vh]">
    <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <ExitIntent />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resources" element={<Suspense fallback={<PageLoader />}><Resources /></Suspense>} />
            <Route path="/resources/:slug" element={<Suspense fallback={<PageLoader />}><ResourceDetail /></Suspense>} />
            <Route path="/placements" element={<Suspense fallback={<PageLoader />}><Placements /></Suspense>} />
            <Route path="/entities" element={<Suspense fallback={<PageLoader />}><Entities /></Suspense>} />
            <Route path="/about" element={<Suspense fallback={<PageLoader />}><About /></Suspense>} />
            <Route path="/blog" element={<Suspense fallback={<PageLoader />}><Blog /></Suspense>} />
            <Route path="/blog/category/:categorySlug" element={<Suspense fallback={<PageLoader />}><Blog /></Suspense>} />
            <Route path="/blog/:slug" element={<Suspense fallback={<PageLoader />}><BlogPost /></Suspense>} />
            <Route path="/training-in-hyderabad" element={<Suspense fallback={<PageLoader />}><Location /></Suspense>} />
            <Route path="/thank-you" element={<Suspense fallback={<PageLoader />}><ThankYou /></Suspense>} />
            <Route path="/compare" element={<Suspense fallback={<PageLoader />}><ComparisonIndex /></Suspense>} />
            <Route path="/compare/:slug" element={<Suspense fallback={<PageLoader />}><Comparison /></Suspense>} />
            {/* Legal / trust pages — static paths rank above the dynamic landing route below */}
            <Route path="/privacy-policy" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/terms" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/refund-policy" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/cookie-policy" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/disclaimer" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/editorial-policy" element={<Suspense fallback={<PageLoader />}><Legal /></Suspense>} />
            <Route path="/:landingSlug" element={<Suspense fallback={<PageLoader />}><LocationCourse /></Suspense>} />
          </Route>
          <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFound /></Suspense>} />
        </Routes>
        <FloatingButtons />
        <StickyMobileCTA />
        <CookieConsent />
      </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
