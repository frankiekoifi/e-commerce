import { useState } from 'react';
import { X, Smartphone, CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface MpesaPaymentProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  onSuccess: () => void;
}

export default function MpesaPayment({ isOpen, onClose, amount, onSuccess }: MpesaPaymentProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const formatPhoneNumber = (phone: string) => {
    // Remove any non-digit characters
    let cleaned = phone.replace(/\D/g, '');
    
    // Convert to 254 format
    if (cleaned.startsWith('0')) {
      cleaned = '254' + cleaned.substring(1);
    } else if (cleaned.startsWith('7') || cleaned.startsWith('1')) {
      cleaned = '254' + cleaned;
    }
    
    return cleaned;
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('processing');
    setMessage('Initiating M-Pesa payment...');

    const formattedPhone = formatPhoneNumber(phoneNumber);

    if (formattedPhone.length !== 12) {
      setStatus('error');
      setMessage('Please enter a valid Kenyan phone number (e.g., 0712345678)');
      return;
    }

    try {
      // Simulate M-Pesa STK Push
      // In production, this would call your backend which integrates with Safaricom Daraja API
      
      setMessage('Sending STK push to your phone...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setMessage('Please check your phone and enter your M-Pesa PIN...');
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate successful payment (in production, you'd poll your backend for transaction status)
      setStatus('success');
      setMessage('Payment successful! Thank you for your purchase.');
      
      setTimeout(() => {
        onSuccess();
        onClose();
        setStatus('idle');
        setPhoneNumber('');
        setMessage('');
      }, 2000);
      
    } catch (error) {
      setStatus('error');
      setMessage('Payment failed. Please try again or contact support.');
    }
  };

  const handleClose = () => {
    if (status !== 'processing') {
      onClose();
      setStatus('idle');
      setPhoneNumber('');
      setMessage('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={handleClose} />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative animate-fadeIn">
          <button
            onClick={handleClose}
            disabled={status === 'processing'}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10 disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Pay with M-Pesa
              </h2>
              <p className="text-gray-600">
                Enter your M-Pesa phone number
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Amount to Pay:</span>
                <span className="text-2xl font-bold text-green-600">
                  KSh {amount.toLocaleString()}
                </span>
              </div>
            </div>

            {status === 'idle' && (
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    M-Pesa Phone Number
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="0712345678 or 254712345678"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Enter your Safaricom M-Pesa number
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Pay KSh {amount.toLocaleString()}
                </button>
              </form>
            )}

            {status === 'processing' && (
              <div className="text-center py-8">
                <Loader className="w-16 h-16 text-green-600 mx-auto mb-4 animate-spin" />
                <p className="text-gray-700 font-medium">{message}</p>
                <p className="text-sm text-gray-500 mt-2">Please don't close this window</p>
              </div>
            )}

            {status === 'success' && (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <p className="text-gray-700 font-medium text-lg">{message}</p>
              </div>
            )}

            {status === 'error' && (
              <div className="text-center py-4">
                <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
                <p className="text-red-600 font-medium mb-4">{message}</p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setMessage('');
                  }}
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  Try Again
                </button>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/1200px-M-PESA_LOGO-01.svg.png" 
                  alt="M-Pesa" 
                  className="h-6"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <span>Powered by Safaricom M-Pesa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}