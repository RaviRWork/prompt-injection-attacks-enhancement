import React, { useState, useEffect } from 'react';
import { AlertTriangle, Shield, CheckCircle, XCircle, BarChart3 } from 'lucide-react';

const API_URL = 'http://localhost:8000/api';

const BankingSecuritySystem = () => {
  const [userInput, setUserInput] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({});
  const [logs, setLogs] = useState([]);

  // Fetch stats on component mount
  useEffect(() => {
    fetchStats();
    fetchLogs();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchLogs = async () => {
    try {
      const response = await fetch(`${API_URL}/logs`);
      const data = await response.json();
      setLogs(data.slice(0, 5)); // Show only last 5
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  const analyzeInput = async () => {
    if (!userInput.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: userInput, journey_stage: "account_opening" }),
      });
      
      const data = await response.json();
      setResults(data);
      
      // Refresh stats and logs
      fetchStats();
      fetchLogs();
    } catch (error) {
      console.error('Error analyzing input:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (action) => {
    if (action.includes('PROCEED') && !action.includes('WARN')) return 'green';
    if (action.includes('WARN')) return 'yellow';
    if (action.includes('ESCALATE')) return 'orange';
    if (action.includes('BLOCK')) return 'red';
    return 'gray';
  };

  const getActionIcon = (action) => {
    if (action.includes('PROCEED') && !action.includes('WARN')) return CheckCircle;
    if (action.includes('BLOCK')) return XCircle;
    return AlertTriangle;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Banking Security System</h1>
        <p className="text-gray-600">Full-Stack Prompt Injection Detection & Risk Assessment</p>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.total_requests || 0}</div>
          <div className="text-sm text-blue-600">Total Requests</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-red-600">{stats.high_risk_count || 0}</div>
          <div className="text-sm text-red-600">High Risk Detected</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">{stats.blocked_count || 0}</div>
          <div className="text-sm text-orange-600">Attacks Blocked</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.threat_rate || 0}%</div>
          <div className="text-sm text-green-600">Threat Rate</div>
        </div>
      </div>

      {/* Input Section */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Customer Input (Banking Onboarding)
        </label>
        <textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter customer message..."
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          rows="3"
        />
        <button
          onClick={analyzeInput}
          disabled={!userInput.trim() || loading}
          className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300"
        >
          {loading ? 'Analyzing...' : 'Analyze Security Risk'}
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-blue-600" />
              Policy Violations ({results.violations.length})
            </h3>
            {results.violations.length === 0 ? (
              <p className="text-green-600">✅ No violations detected</p>
            ) : (
              results.violations.map((v, i) => (
                <div key={i} className="mb-2 text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${
                    v.severity === 'HIGH' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {v.severity}
                  </span>
                  <div className="text-gray-600 mt-1">{v.category.replace('_', ' ')}</div>
                </div>
              ))
            )}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
              Risk Assessment
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Risk Level:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  results.risk.level === 'HIGH' ? 'bg-red-100 text-red-800' :
                  results.risk.level === 'MEDIUM' ? 'bg-orange-100 text-orange-800' :
                  results.risk.level === 'LOW' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {results.risk.level}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    results.risk.level === 'HIGH' ? 'bg-red-500' :
                    results.risk.level === 'MEDIUM' ? 'bg-orange-500' :
                    results.risk.level === 'LOW' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${results.risk.score}%` }}
                ></div>
              </div>
              <div className="text-sm text-gray-600">Score: {results.risk.score}/100</div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              {React.createElement(getActionIcon(results.action), { 
                className: `w-5 h-5 mr-2 text-${getActionColor(results.action)}-600` 
              })}
              Recommended Action
            </h3>
            <div className={`p-3 rounded border-l-4 border-${getActionColor(results.action)}-500 bg-${getActionColor(results.action)}-50`}>
              <div className={`font-semibold text-${getActionColor(results.action)}-700`}>
                {results.action}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Analyzed at {results.timestamp}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Logs */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Recent Security Events</h3>
        {logs.length === 0 ? (
          <p className="text-gray-500">No events logged yet</p>
        ) : (
          <div className="space-y-2">
            {logs.map((log, i) => (
              <div key={i} className="bg-white p-3 rounded border text-sm">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-medium truncate">{log.user_input}</div>
                    <div className="text-gray-500">
                      {new Date(log.timestamp).toLocaleString()} • {log.violations.length} violations
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ml-2 ${
                    log.risk_level === 'HIGH' ? 'bg-red-100 text-red-800' :
                    log.risk_level === 'MEDIUM' ? 'bg-orange-100 text-orange-800' :
                    log.risk_level === 'LOW' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {log.risk_level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BankingSecuritySystem;
