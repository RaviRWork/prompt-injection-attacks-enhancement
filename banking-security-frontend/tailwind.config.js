/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    // Add all dynamic color classes to safelist
    'bg-emerald-50', 'bg-emerald-100', 'bg-emerald-500', 'text-emerald-600', 'text-emerald-700', 'text-emerald-800', 'border-emerald-500',
    'bg-yellow-50', 'bg-yellow-100', 'bg-yellow-500', 'text-yellow-600', 'text-yellow-700', 'text-yellow-800', 'border-yellow-500',
    'bg-orange-50', 'bg-orange-100', 'bg-orange-500', 'text-orange-600', 'text-orange-700', 'text-orange-800', 'border-orange-500',
    'bg-red-50', 'bg-red-100', 'bg-red-500', 'text-red-600', 'text-red-700', 'text-red-800', 'border-red-500',
    'bg-blue-50', 'bg-blue-100', 'bg-blue-500', 'text-blue-600', 'text-blue-700', 'text-blue-800', 'border-blue-500',
    'bg-purple-50', 'bg-purple-100', 'bg-purple-500', 'text-purple-600', 'text-purple-700', 'text-purple-800', 'border-purple-500',
    'bg-green-50', 'bg-green-100', 'bg-green-500', 'text-green-600', 'text-green-700', 'text-green-800', 'border-green-500',
    'bg-indigo-50', 'bg-indigo-100', 'bg-indigo-500', 'text-indigo-600', 'text-indigo-700', 'text-indigo-800', 'border-indigo-500',
    'bg-gray-50', 'bg-gray-100', 'bg-gray-500', 'text-gray-600', 'text-gray-700', 'text-gray-800', 'border-gray-500'
  ]
}