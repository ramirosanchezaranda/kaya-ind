import React, { useState } from 'react';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage('Te hemos enviado un correo de confirmación. Por favor revisa tu bandeja de entrada.');
        setFormData({ name: '', email: '', password: '' });
      } else {
        throw new Error(data.message || 'Error en el registro');
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Error en el registro');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="brutalist-border p-4 w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Nombre completo</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full brutalist-border px-4 py-2 focus:outline-none focus:border-kaya-accent"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full brutalist-border px-4 py-2 focus:outline-none focus:border-kaya-accent"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            className="w-full brutalist-border px-4 py-2 focus:outline-none focus:border-kaya-accent"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full brutalist-border py-2 px-4 hover:text-kaya-accent"
        >
          {isLoading ? 'REGISTRANDO...' : 'REGISTRARSE'}
        </button>
      </form>

      {successMessage && (
        <div className="mt-4">
          <div className="bg-green-50 brutalist-border p-4">
            <h3 className="text-lg font-bold text-green-800">¡Registro exitoso!</h3>
            <p className="text-green-700">{successMessage}</p>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="mt-4">
          <div className="bg-red-50 brutalist-border p-4">
            <h3 className="text-lg font-bold text-red-800">Error en el registro</h3>
            <p className="text-red-700">{errorMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}