import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthInput } from '../components/auth/AuthInput';
import { SocialButton } from '../components/auth/SocialButton'; // Importa tu nuevo componente

export function Login() {
    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to continue your journey"
        >
            <div className="space-y-4">
                {/* Integración de tus SocialButtons */}
                <SocialButton 
                    icon={<img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />} 
                    text="Continue with Google" 
                />
                <SocialButton 
                    icon={<img src="https://www.svgrepo.com/show/442935/apple.svg" className="w-5 h-5" alt="Apple" />} 
                    text="Continue with Apple" 
                />

                {/* Separador visual elegante */}
                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-200"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-4 text-slate-400 font-medium">Or continue with email</span>
                    </div>
                </div>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <AuthInput
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                    />

                    <AuthInput
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                    />

                    <button
                        type="submit"
                        className="w-full bg-navy text-white py-3.5 rounded-xl font-semibold hover:bg-navy/90 transform transition-all active:scale-[0.98] shadow-lg shadow-navy/10"
                    >
                        Sign In
                    </button>

                    <div className="text-center">
                        <Link
                            to="/register"
                            className="text-sm text-slate-500 hover:text-coral transition-colors font-medium"
                        >
                            Don't have an account? <span className="text-coral font-bold">Register</span>
                        </Link>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}