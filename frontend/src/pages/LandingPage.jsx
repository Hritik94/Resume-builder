import { Link } from "react-router-dom";
import {
  FileText,
  CheckCircle,
  Download,
  Sparkles,
  ArrowRight,
  LayoutTemplate,
  ShieldCheck,
} from "lucide-react";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-blue-100 bg-white/90 px-6 py-4 backdrop-blur-md md:px-12">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 p-2 text-white shadow-md shadow-blue-200">
            <FileText size={25} />
          </div>

          <span className="text-2xl font-bold text-gray-900">
            Smart
            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Resume
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-2 font-medium text-white shadow-md shadow-blue-200 transition hover:from-blue-700 hover:to-indigo-700"
          >
            Sign Up
          </Link>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative isolate mx-auto grid max-w-7xl items-center gap-12 overflow-hidden px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl"></div>

        <div className="pointer-events-none absolute -bottom-20 left-0 -z-10 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl"></div>

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            
            Build your career with confidence
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Build a Resume
            <span className="block bg-linear-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
              That Gets You Hired
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
            Create professional, ATS-friendly resumes in minutes. Choose
            beautiful templates, customize your information and download your
            resume as a PDF.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 via-indigo-600 to-blue-700 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-300/40 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-300/50"
            >
              Create Your Resume
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-green-500" />
              Easy to use
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-green-500" />
              PDF Download
            </span>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rotate-6 rounded-2xl bg-linear-to-br from-blue-200 via-indigo-100 to-blue-50 shadow-xl shadow-blue-200/40"></div>

          <div className="relative rounded-2xl border bg-white p-8 shadow-2xl">
            <div className="border-b pb-5 text-center">
              <div className="text-2xl font-bold text-gray-900">Hritik Kumar Yadav</div>
              <p className="mt-2 text-sm text-gray-500">Full Stack Developer</p>
              <p className="mt-2 text-xs text-gray-400">
                hritik@example.com | +91 9876543210
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="border-b border-blue-200 pb-2 font-bold text-blue-700">
                  EDUCATION
                </h3>
                <div className="mt-3 h-2 w-3/4 rounded bg-gray-200"></div>
                <div className="mt-2 h-2 w-1/2 rounded bg-gray-100"></div>
              </div>

              <div>
                <h3 className="border-b pb-2 font-bold text-blue-700">
                  EXPERIENCE
                </h3>
                <div className="mt-3 h-2 w-full rounded bg-gray-200"></div>
                <div className="mt-2 h-2 w-5/6 rounded bg-gray-100"></div>
                <div className="mt-2 h-2 w-4/5 rounded bg-gray-100"></div>
              </div>

              <div>
                <h3 className="border-b pb-2 font-bold text-blue-700">
                  SKILLS
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["React", "Node.js", "MongoDB", "JavaScript"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="rounded bg-blue-50 px-3 py-1 text-xs text-blue-700"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-green-50 py-3 text-sm font-medium text-green-700">
              <CheckCircle size={17} />
              Professional Resume Ready
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section
        id="features"
        className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 px-6 py-20 md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Everything You Need to Build Your Resume
            </h2>

            <p className="mt-4 text-gray-500">
              Simple tools to help you create a professional resume.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            <FeatureCard
              icon={<LayoutTemplate size={28} />}
              title="Professional Templates"
              description="Choose from clean and professional resume templates to present your skills and experience."
            />

            <FeatureCard
              icon={<FileText size={28} />}
              title="Easy Resume Builder"
              description="Add your education, experience, projects and technical skills with an easy-to-use editor."
            />

            <FeatureCard
              icon={<Download size={28} />}
              title="PDF Download"
              description="Download your completed resume as a professional PDF whenever you need it."
            />

            <FeatureCard
              icon={<ShieldCheck size={28} />}
              title="Secure Account"
              description="Your account is protected with secure authentication and encrypted passwords."
            />

            <FeatureCard
              icon={<Sparkles size={28} />}
              title="Easy Customization"
              description="Edit your resume whenever you want and keep your professional information updated."
            />

            <FeatureCard
              icon={<CheckCircle size={28} />}
              title="Manage Your Resumes"
              description="Create, edit, view and manage all your resumes from one dashboard."
            />
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Ready to Build Your Professional Resume?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-500">
          Take the next step in your career. Create your resume and showcase
          your potential.
        </p>

        <Link
          to="/register"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          Get Started Now
          <ArrowRight size={18} />
        </Link>
      </section>
      {/* Footer */}
      <footer className="border-t border-blue-100 bg-linear-to-r from-blue-50 via-white to-indigo-50 px-6 py-10 text-center">
        <div className="flex items-center justify-center gap-2">
          <FileText className="text-blue-600" size={22} />
          <span className="font-bold text-gray-900">
            Smart
            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Resume
            </span>
          </span>
        </div>

        <p className="mt-3 text-sm text-gray-500">
          Build your future, one resume at a time.
        </p>

        <p className="mt-5 text-xs text-gray-400">
          © {new Date().getFullYear()} SmartResume. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-blue-100/70 bg-white/90 p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100">
      <div className="mb-5 inline-flex rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 p-3 text-white shadow-md shadow-blue-200">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-bold text-gray-800">{title}</h3>

      <p className="leading-relaxed text-gray-500">{description}</p>
    </div>
  );
}

export default LandingPage;


