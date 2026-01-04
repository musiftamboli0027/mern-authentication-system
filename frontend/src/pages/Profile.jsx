import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="container">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass"
                style={{ padding: '3rem', textAlign: 'center' }}
            >
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                    {user?.name?.[0].toUpperCase()}
                </div>
                <h1>Welcome, {user?.name}!</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Email: {user?.email}</p>
                <p style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.25rem 1rem', borderRadius: '1rem', backgroundColor: user?.role === 'admin' ? '#f59e0b' : '#334155', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    ROLE: {user?.role?.toUpperCase()}
                </p>

                <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <h3>Account Statistics</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                        <div className="glass" style={{ padding: '1.5rem' }}>
                            <small>Member Since</small>
                            <p>{new Date().getFullYear()}</p>
                        </div>
                        <div className="glass" style={{ padding: '1.5rem' }}>
                            <small>Security Status</small>
                            <p style={{ color: 'var(--success)' }}>Protected</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Profile;
