import { useState } from 'react';
import { Mail, ShieldCheck, KeyRound, Sparkles, LogIn } from 'lucide-react';

export default function LoginModal({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [stage, setStage] = useState('email'); // 'email' | 'otp'
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate sending OTP link with neon flash logic
    await new Promise(resolve => setTimeout(resolve, 1200));
    setLoading(false);
    setStage('otp');
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    if (!otp) return;

    setLoading(true);
    // Simulate Decrypting token
    await new Promise(resolve => setTimeout(resolve, 1400));
    setLoading(false);
    onLoginSuccess(email);
  };

  return (
    <div id="login-modal-container" className="text-left py-2">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-[#141414]/5 border border-[#141414]/10 rounded-none flex items-center justify-center mx-auto mb-3 text-[#d34a2e]">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h4 className="font-serif italic text-lg font-bold text-[#141414]">Lumina Core Network Portal</h4>
        <p className="text-xs text-[#141414]/60 mt-1.5 leading-relaxed">
          Access your secure scholar workspaces, cloud resources, and private cohort nodes.
        </p>
      </div>

      {stage === 'email' ? (
        <form onSubmit={handleSendCode} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141414]/60 mb-2 flex items-center gap-1.5 font-mono">
              <Mail className="w-4 h-4 text-[#d34a2e]" /> // Scholar Email
            </label>
            <input
              required
              type="email"
              placeholder="e.g. resident@lumina.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] text-sm outline-none"
            />
          </div>

          <div className="text-[11px] text-[#141414]/60 leading-relaxed font-sans">
            💬 No passwords required. Lumina core uses decentralised password-less credential links sent directly to your institutional mailbox.
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] font-semibold py-3.5 px-6 rounded-none text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <span>Sending Credentials Link...</span>
            ) : (
              <>
                <span>Acquire Credentials Link</span>
                <LogIn className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyCode} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141414]/60 mb-2 flex items-center gap-1.5 font-mono">
              <KeyRound className="w-4 h-4 text-[#d34a2e]" /> // 6-Digit Decryption Token
            </label>
            <input
              required
              maxLength={6}
              type="text"
              placeholder="e.g. 542 901"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] font-mono text-center text-lg tracking-[0.2em] outline-none"
            />
          </div>

          <div className="text-[11px] text-[#141414]/60 leading-relaxed text-center font-sans">
            Verification email dispatched. Link is active for exactly 15 minutes.
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] font-semibold py-3.5 px-6 rounded-none text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <span>Decrypting Session Tokens...</span>
            ) : (
              <>
                <span>Decrypt & Login</span>
                <Sparkles className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setStage('email')}
            className="w-full text-center text-xs text-[#141414]/60 hover:text-[#141414] transition-colors pt-2 block underline"
          >
            Change Email Address
          </button>
        </form>
      )}
    </div>
  );
}
