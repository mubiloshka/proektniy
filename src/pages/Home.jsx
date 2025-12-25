
import imagi from '../assets/img.png'
import logo from '../assets/logo.png'
import suces from '../assets/rec.png'
export default function LandingPage() {
  
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src={logo} alt="" />
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900">Home</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Product</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Pricing</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">About Us</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Blog</a>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
              This Headline Is The Gist Of The Whole Website
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              And this paragraph is to give more information. Making it stand out with a bigger font size, so it is easy to read.
            </p>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700">
                Get Started
              </button>
              <span className="text-sm text-gray-500">No Credit Card Required</span>
            </div>
            <div className="flex items-center space-x-6 mt-12">
              <span className="text-gray-400">logitech</span>
              <span className="text-gray-400">Google</span>
              <span className="text-gray-400">amazon</span>
            </div>
          </div>
          <div>



                <img className="bg-gray-200 rounded-lg shadow-xl w-109 h-[490px] flex items-center justify-center" src={imagi} alt="" />
          
            
          </div>
        </div>
      </section>
{/* Features Grid */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">First Benefit</h3>
                  <p className="text-gray-600">
                    Explain, what this will do to benefit it can also be some more detail oriented.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Second Benefit</h3>
                  <p className="text-gray-600">
                    This description also explains what this second benefit can or cannot do to benefit readers.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Third Benefit</h3>
                  <p className="text-gray-600">
                    And this third and the last one of this part that benefit that gives a quick description.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Headline of Modern and Digital Landing Platform Seconds
              </h2>
              <p className="text-gray-600 mb-4">
                The following description is about the platform that will benefit you. We are ready building a digital lending strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-gray-900 mb-16">Benefits of working with us</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">True cases you're filing</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed eiusmod tempor incididunt.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Full spectrum of services</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Impossible? We're on it</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor ut labore.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Flexible work terms</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-blue-600 font-semibold mb-4">Success Story</h3>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nowadays, it isn't uncommon to see lenders rapidly adopting a digital lending process
              </h2>
              <a href="#" className="text-blue-600 hover:underline">
                Read Success Story →
              </a>
            </div>
            <div>
             
                <img className="bg-gray-200 rounded-lg shadow-xl w-136 h-116 flex items-center justify-center" src={suces} alt="" />
              
            </div>
          </div>
        </div>
      </section>


{/* Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-gray-900 mb-16">The process we follow</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold">
              1
            </div>
            <h3 className="text-xl font-semibold mb-2">Ideate</h3>
            <p className="text-gray-600 text-sm">
              Transform idea into working model
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold">
              2
            </div>
            <h3 className="text-xl font-semibold mb-2">Design</h3>
            <p className="text-gray-600 text-sm">
              Wireframe and design the digital product
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold">
              3
            </div>
            <h3 className="text-xl font-semibold mb-2">Develop</h3>
            <p className="text-gray-600 text-sm">
              Develop the design into fully functional digital
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold">
              4
            </div>
            <h3 className="text-xl font-semibold mb-2">Deploy</h3>
            <p className="text-gray-600 text-sm">
              Release out the product to the targeted market
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            The Is Closing Headline To Make A Impact For Call To Action
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Nowadays, it isn't uncommon to see lenders rapidly adopting a digital lending strategy to streamline the loan application workflow to not increase workflow or productivity.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-md hover:bg-gray-100 font-semibold">
            Get In Touch →
          </button>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-12 flex-wrap">
            <span className="text-gray-400 text-xl">PHILIPS</span>
            <span className="text-gray-400 text-xl">logitech</span>
            <span className="text-gray-400 text-xl">amazon</span>
            <span className="text-gray-400 text-xl">facebook</span>
            <span className="text-gray-400 text-xl">Google</span>
            <span className="text-gray-400 text-xl">LinkedIn</span>
          </div>
        </div>
      </section>

{/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">FinanceAid</h3>
              <p className="text-gray-400 text-sm">
                Making digital lending accessible to everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">GDPR</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}