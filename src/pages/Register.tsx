import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthInput } from '../components/auth/AuthInput';
import { SocialButton } from '../components/auth/SocialButton';

export function Register() {
    return (
        <AuthLayout
            title="Create account"
            subtitle="Start exploring the world today"
        >
            <div className="space-y-4">
                <SocialButton 
                    icon={<img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />} 
                    text="Sign up with Google" 
                />

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-200"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-4 text-slate-400 font-medium">Or use your email</span>
                    </div>
                </div>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <AuthInput
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                    />

                    <AuthInput
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                    />

                    <AuthInput
                        label="Password"
                        type="password"
                        placeholder="Create password"
                    />

                    <button
                        type="submit"
                        className="w-full bg-coral text-white py-3.5 rounded-xl font-semibold hover:bg-coral-light transform transition-all active:scale-[0.98] shadow-lg shadow-coral/20"
                    >
                        Create Account
                    </button>

                    <div className="text-center">
                        <Link
                            to="/login"
                            className="text-sm text-slate-500 hover:text-coral transition-colors font-medium"
                        >
                            Already have an account? <span className="text-coral font-bold">Sign In</span>
                        </Link>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}