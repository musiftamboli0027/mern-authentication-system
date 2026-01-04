import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [strength, setStrength] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();

    // Password strength logic
    useEffect(() => {
        const pass = formData.password;
        let score = 0;
        if (pass.length > 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;
        setStrength(score);
    }, [formData.password]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (strength < 2) return alert('Password is too weak');
        setIsSubmitting(true);
        const success = await signup(formData.name, formData.email, formData.password);
        setIsSubmitting(false);
        if (success) navigate('/profile');
    };

    const strengthColor = ['#ef4444', '#f59e0b', '#10b981', '#059669'][strength - 1] || '#334155';

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="container"
            style={{ maxWidth: '450px', marginTop: '3rem' }}
        >
            <div className="glass" style={{ padding: '2.5rem' }}>
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                        {/* Strength Indicator */}
                        <div style={{ height: '4px', width: '100%', backgroundColor: '#334155', marginTop: '0.5rem', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${(strength / 4) * 100}%`, backgroundColor: strengthColor, transition: '0.3s' }}></div>
                        </div>
                        <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                            Strength: {['Weak', 'Fair', 'Good', 'Strong'][strength - 1] || 'Too short'}
                        </small>
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
                        {isSubmitting ? 'Creating Account...' : 'Get Started'}
                    </button>
                </form>
                <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Log in</Link>
                </p>
            </div>
        </motion.div>
    );
};

export default Signup;
