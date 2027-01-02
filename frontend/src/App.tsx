import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./layouts/PublicLayout";
const Home = lazy(() => import("./pages/public/Home"));
const Paths = lazy(() => import("./pages/public/Paths"));
const Analytics = lazy(() => import("./pages/public/Analytics"));
const Design = lazy(() => import("./pages/public/Design"));
const Management = lazy(() => import("./pages/public/Management"));
const Development = lazy(() => import("./pages/public/Development"));
const Resources = lazy(() => import("./pages/public/Resources"));
const Skills = lazy(() => import("./pages/public/Skills"));
const Portfolio = lazy(() => import("./pages/public/Portfolio"));
const Interview = lazy(() => import("./pages/public/Interview"));
const Company = lazy(() => import("./pages/public/Company"));
const Support = lazy(() => import("./pages/public/Support"));
const Accessibility = lazy(() => import("./pages/public/Accessibility"));
const Terms = lazy(() => import("./pages/public/Terms"));
const Privacy = lazy(() => import("./pages/public/Privacy"));
const Cookies = lazy(() => import("./pages/public/Cookies"));
const ErrorPage = lazy(() => import("./pages/public/ErrorPage"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const Forgot = lazy(() => import("./pages/auth/Forgot"));
const Reset = lazy(() => import("./pages/auth/Reset"));
const Verify = lazy(() => import("./pages/auth/Verify"));
const Success = lazy(() => import("./pages/auth/Success"));
const Personal = lazy(() => import("./pages/onboarding/Personal"));
const Background = lazy(() => import("./pages/onboarding/Background"));
const Goals = lazy(() => import("./pages/onboarding/Goals"));
const Preferences = lazy(() => import("./pages/onboarding/Preferences"));
const Overview = lazy(() => import("./pages/dashboard/Overview"));
const Roadmap = lazy(() => import("./pages/dashboard/Roadmap"));
const Assessment = lazy(() => import("./pages/dashboard/Assessment"));
const Projects = lazy(() => import("./pages/dashboard/Projects"));
const NotFound = lazy(() => import("./pages/public/NotFound"));
const How = lazy(() => import("./pages/public/How"));
const Study = lazy(() => import("./pages/public/Study"));
const Security = lazy(() => import("./pages/public/Security"));
const Marketing = lazy(() => import("./pages/public/Marketing"));
const PortfolioReview = lazy(() => import("./pages/public/PortfolioReview"));
const Faq = lazy(() => import("./pages/public/Faq"));
const Discovery = lazy(() => import("./pages/public/Discovery"));
const Compare = lazy(() => import("./pages/public/Compare"));
export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/paths" element={<Paths />} />
      <Route path="/paths/data-analytics" element={<Analytics />} />
      <Route path="/paths/product-design" element={<Design />} />
      <Route path="/paths/project-management" element={<Management />} />
      <Route path="/paths/web-development" element={<Development />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/resources/transferable-skills" element={<Skills />} />
      <Route path="/resources/portfolio" element={<Portfolio />} />
      <Route path="/resources/interview-stories" element={<Interview />} />
      <Route path="/company" element={<Company />} />
      <Route path="/support" element={<Support />} />
      <Route path="/accessibility" element={<Accessibility />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/cookies" element={<Cookies />} />
      <Route path="/error" element={<ErrorPage />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/forgot-password" element={<Forgot />} />
      <Route path="/auth/reset-password" element={<Reset />} />
      <Route path="/auth/verify-email" element={<Verify />} />
      <Route path="/auth/success" element={<Success />} />
      <Route path="/onboarding/personal" element={<Personal />} />
      <Route path="/onboarding/background" element={<Background />} />
      <Route path="/onboarding/goals" element={<Goals />} />
      <Route path="/onboarding/preferences" element={<Preferences />} />
      <Route path="/dashboard" element={<Overview />} />
      <Route path="/dashboard/roadmap" element={<Roadmap />} />
      <Route path="/dashboard/assessment" element={<Assessment />} />
      <Route path="/dashboard/projects" element={<Projects />} />
      <Route path="/how-it-works" element={<How />} />
      <Route path="/resources/study-plan" element={<Study />} />
      <Route path="/paths/cybersecurity" element={<Security />} />
      <Route path="/paths/digital-marketing" element={<Marketing />} />
      <Route path="/resources/career-change-cv" element={<PortfolioReview />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/discovery" element={<Discovery />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
