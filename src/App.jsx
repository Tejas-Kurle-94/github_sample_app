
import './App.css'
import { IoMailOutline } from "react-icons/io5";

function App() {

  return (
    <>
      <main className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white transition-colors duration-200">
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <header className="w-full px-4 sm:px-10 py-6 flex items-center justify-between z-10">
            <div className="layout-content-container flex w-full max-w-240 mx-auto items-center justify-between">
              <div className="flex items-center gap-3 text-gray-900 dark:text-white">
                <div className="size-8 text-primary">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                  </svg>
                </div>
                <h2 className="text-lg font-bold tracking-tight">GitHub Demo App</h2>
              </div>
            </div>
          </header>
          <main className="grow flex items-center justify-center px-4 sm:px-10 py-12 sm:py-20">
            <div className="layout-content-container flex flex-col max-w-240 w-full items-center">
              <div className="w-full max-w-3xl flex flex-col gap-10 items-center text-center">
                <div className="flex flex-col gap-6 items-center">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] tracking-tight text-gray-900 dark:text-white max-w-200">
                    Master the Art of <span className="text-transparent bg-clip-text bg-linear-to-r from-green-500 to-primary">Minimalism.</span>
                  </h1>
                  <p className="text-lg sm:text-xl font-normal leading-relaxed text-gray-600 dark:text-gray-300 max-w-160">
                    Get curated design tips, coding tricks, and industry news sent straight to your inbox every Tuesday. No fluff, just value.
                  </p>
                </div>
                <div className="w-full flex justify-center mt-4">
                  <form className="flex flex-col sm:flex-row w-full max-w-130 gap-3 sm:gap-2 relative">
                    <div className="relative grow h-14 sm:h-16">
                      <input className="form-input block w-full h-full pl-11 pr-4 rounded-xl border-0 bg-white dark:bg-surface-dark text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-200 dark:ring-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-base sm:leading-6 transition-all duration-200" placeholder="Enter your email address..." required="" type="email" />
                    </div>
                    <button className="h-14 sm:h-16 px-8 rounded-xl bg-primary hover:bg-[#15c550] active:scale-[0.98] text-background-dark text-base font-bold tracking-wide shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer" type="button">
                      <span>Subscribe Now</span>
                    </button>
                  </form>
                </div>
                <div className="flex flex-col items-center gap-2 mt-2 opacity-80">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2 overflow-hidden">
                      <div className="inline-block h-6 w-6 rounded-full bg-linear-to-br from-blue-400 to-blue-600 ring-2 ring-white dark:ring-background-dark" data-alt="User avatar placeholder with blue gradient"></div>
                      <div className="inline-block h-6 w-6 rounded-full bg-linear-to-br from-purple-400 to-purple-600 ring-2 ring-white dark:ring-background-dark" data-alt="User avatar placeholder with purple gradient"></div>
                      <div className="inline-block h-6 w-6 rounded-full bg-linear-to-br from-orange-400 to-orange-600 ring-2 ring-white dark:ring-background-dark" data-alt="User avatar placeholder with orange gradient"></div>
                    </div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Join 5,000+ designers</span>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500">Unsubscribe at any time. No spam.</p>
                </div>
              </div>
            </div>
          </main>
          <footer className="w-full px-4 sm:px-10 py-8 mt-auto border-t border-gray-100 dark:border-gray-800">
            <div className="layout-content-container flex flex-col md:flex-row max-w-240 mx-auto items-center justify-between gap-6 text-center md:text-left">
              <p className="text-sm text-gray-500 dark:text-gray-400">© 2024 Tejas Kurle Inc.</p>
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
                <a className="text-sm font-medium text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" href="#">Privacy Policy</a>
                <a className="text-sm font-medium text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" href="#">Terms of Service</a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  )
}

export default App
