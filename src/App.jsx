import { useState, useEffect } from 'react';
import { Package, BarChart3, DollarSign, RotateCcw, CheckCircle, TrendingUp } from 'lucide-react';

export default function SalesRegisterSystem() {
  const [saleCounter, setSaleCounter] = useState(1);
  const [salesHistory, setSalesHistory] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    description: '',
    quantity: '',
    unitPrice: ''
  });

  // Calculate total
  const calculateTotal = () => {
    const quantity = parseFloat(formData.quantity) || 0;
    const unitPrice = parseFloat(formData.unitPrice) || 0;
    return quantity * unitPrice;
  };

  // Update date and time
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      setCurrentDateTime(now.toLocaleDateString('es-GT', options));
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Clear form
  const clearForm = () => {
    setFormData({
      description: '',
      quantity: '',
      unitPrice: ''
    });
  };

  // Submit form
  const handleSubmit = () => {
    const description = formData.description.trim();
    const quantity = parseFloat(formData.quantity);
    const unitPrice = parseFloat(formData.unitPrice);
    const total = calculateTotal();

    if (description && quantity && unitPrice) {
      const newSale = {
        id: `Venta #${String(saleCounter).padStart(3, '0')}`,
        description: description,
        quantity: quantity,
        unitPrice: unitPrice,
        total: total,
        time: new Date().toLocaleTimeString('es-GT', { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        })
      };

      // Update state
      setSalesHistory(prev => [newSale, ...prev]);
      setTotalRevenue(prev => prev + total);
      setSaleCounter(prev => prev + 1);
      
      // Show success animation
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 600);
      
      // Clear form
      clearForm();
      
      // Show notification
      showNotification('¡Venta registrada exitosamente!', 'success');
    } else {
      alert('Por favor, completa todos los campos');
    }
  };

  // Show notification
  const showNotification = (message, type) => {
    // This would typically use a toast library in a real app
    alert(message);
  };

  // Calculate stats
  const totalSales = salesHistory.length;
  const avgSale = totalSales > 0 ? totalRevenue / totalSales : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-blue-600 p-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-gray-700 text-white p-8 text-center relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"></div>
            <h1 className="text-3xl font-bold mb-4">💼 Sistema de Ventas</h1>
            <div className="bg-blue-500/20 rounded-full px-6 py-3 inline-flex items-center justify-between gap-8">
              <div className="text-lg font-semibold">Venta #{String(saleCounter).padStart(3, '0')}</div>
              <div className="text-sm opacity-90">{currentDateTime}</div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10">
            <div className="space-y-8">
              {/* Description */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Package className="w-5 h-5 opacity-70" />
                  Descripción del Producto
                </label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Ingrese la descripción del producto..."
                  className="w-full px-5 py-4 border-2 border-slate-200 rounded-2xl text-base bg-slate-50 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:bg-white focus:shadow-lg focus:-translate-y-0.5"
                  required
                />
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-slate-800 font-semibold">
                  <BarChart3 className="w-5 h-5 opacity-70" />
                  Cantidad
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="0"
                  min="1"
                  step="1"
                  className="w-full px-5 py-4 border-2 border-slate-200 rounded-2xl text-base bg-slate-50 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:bg-white focus:shadow-lg focus:-translate-y-0.5"
                  required
                />
              </div>

              {/* Unit Price */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-slate-800 font-semibold">
                  <DollarSign className="w-5 h-5 opacity-70" />
                  Precio Unitario
                </label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-500 font-semibold pointer-events-none">Q</span>
                  <input
                    type="number"
                    name="unitPrice"
                    value={formData.unitPrice}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full pl-12 pr-5 py-4 border-2 border-slate-200 rounded-2xl text-base bg-slate-50 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:bg-white focus:shadow-lg focus:-translate-y-0.5"
                    required
                  />
                </div>
              </div>

              {/* Total Display */}
              <div className={`bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-8 rounded-2xl text-center relative overflow-hidden transition-transform duration-300 ${showSuccess ? 'scale-105' : ''}`}>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
                <div className="text-sm opacity-90 mb-2 uppercase tracking-wider">Total de la Venta</div>
                <div className="text-4xl font-bold mb-2 drop-shadow-md">Q {calculateTotal().toFixed(2)}</div>
                <div className="text-sm opacity-80">
                  {parseFloat(formData.quantity) || 0} × Q {(parseFloat(formData.unitPrice) || 0).toFixed(2)}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={clearForm}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <RotateCcw className="w-4 h-4" />
                  Limpiar
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-blue-500/30"
                >
                  <CheckCircle className="w-4 h-4" />
                  Registrar Venta
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sales History */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 max-h-[80vh] overflow-y-auto">
          {/* History Header */}
          <div className="bg-gradient-to-r from-gray-700 to-gray-600 text-white p-6 text-center">
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Historial de Ventas
            </h2>
          </div>

          <div className="p-5">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 p-5 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl mb-5">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-800">{totalSales}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Ventas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-800">Q {totalRevenue.toFixed(0)}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Ingresos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-800">Q {avgSale.toFixed(0)}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Promedio</div>
              </div>
            </div>

            {/* Sales List */}
            {salesHistory.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <Package className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No hay ventas registradas</h3>
                <p>Las ventas aparecerán aquí una vez que registres la primera</p>
              </div>
            ) : (
              <div className="space-y-4">
                {salesHistory.map((sale, index) => (
                  <div key={index} className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-blue-300">
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-lg font-bold text-blue-800">{sale.id}</div>
                      <div className="text-xs text-slate-500">{sale.time}</div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 items-center">
                      <div>
                        <div className="font-semibold text-slate-800">{sale.description}</div>
                        <div className="text-sm text-slate-500">{sale.quantity} × Q {sale.unitPrice.toFixed(2)}</div>
                      </div>
                      <div></div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-600">Q {sale.total.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}