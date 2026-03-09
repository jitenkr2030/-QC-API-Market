import { NextRequest, NextResponse } from 'next/server';
import { OriginQuantumAdapter, ORIGIN_QUANTUM_BACKENDS } from '../../lib/originQuantum';

/**
 * Origin Quantum API Routes
 * 
 * Provides REST API endpoints for interacting with Origin Quantum services:
 * - Job submission
 * - Status checking
 * - Backend information
 * - Credential validation
 */

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  
  // For demo purposes, return mock data
  // In production, these would call actual Origin Quantum APIs
  
  switch (action) {
    case 'backends':
      return NextResponse.json({
        success: true,
        data: ORIGIN_QUANTUM_BACKENDS,
      });
      
    case 'status':
      const backendId = searchParams.get('backend');
      const backend = ORIGIN_QUANTUM_BACKENDS.find(b => b.id === backendId);
      if (!backend) {
        return NextResponse.json({
          success: false,
          error: 'Backend not found',
        }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        data: {
          id: backend.id,
          status: backend.status,
          qubits: backend.qubits,
          lastCalibration: new Date().toISOString(),
        },
      });
      
    case 'test':
      // Simulate connection test
      return NextResponse.json({
        success: true,
        message: 'Successfully connected to Origin Quantum Cloud',
        timestamp: new Date().toISOString(),
      });
      
    default:
      return NextResponse.json({
        success: true,
        message: 'Origin Quantum API is running',
        version: '1.0.0',
        availableActions: ['backends', 'status', 'submit', 'job'],
      });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;
    
    switch (action) {
      case 'submit_job': {
        // Validate job submission
        if (!data.backend || !data.circuit) {
          return NextResponse.json({
            success: false,
            error: 'Missing required fields: backend, circuit',
          }, { status: 400 });
        }
        
        const backend = ORIGIN_QUANTUM_BACKENDS.find(b => b.id === data.backend);
        if (!backend) {
          return NextResponse.json({
            success: false,
            error: 'Invalid backend selected',
          }, { status: 400 });
        }
        
        // Create mock job response
        const jobId = `oq_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        return NextResponse.json({
          success: true,
          data: {
            jobId,
            backend: backend.name,
            status: 'queued',
            estimatedQueueTime: backend.type === 'qpu' ? 300 : 10,
            createdAt: new Date().toISOString(),
          },
        });
      }
      
      case 'test_connection': {
        // Simulate credential validation
        const { apiKey, secretKey } = data;
        
        if (!apiKey || !secretKey) {
          return NextResponse.json({
            success: false,
            error: 'Missing API credentials',
          }, { status: 400 });
        }
        
        // In production, validate against Origin Quantum API
        return NextResponse.json({
          success: true,
          message: 'Credentials validated successfully',
          account: {
            type: 'Enterprise',
            quota: 10000,
            used: 2340,
          },
        });
      }
      
      case 'get_quote': {
        const { backendId, shots, duration } = data;
        
        const backend = ORIGIN_QUANTUM_BACKENDS.find(b => b.id === backendId);
        if (!backend) {
          return NextResponse.json({
            success: false,
            error: 'Backend not found',
          }, { status: 404 });
        }
        
        let estimatedCost = 0;
        if (backend.type === 'qpu' && shots) {
          estimatedCost = backend.pricing.amount * shots;
        } else if (backend.type === 'simulator' && duration) {
          estimatedCost = backend.pricing.amount * (duration / 60);
        }
        
        return NextResponse.json({
          success: true,
          data: {
            backend: backend.name,
            tier: backend.tier,
            estimatedCost,
            currency: backend.pricing.currency,
            breakdown: backend.pricing,
          },
        });
      }
      
      default:
        return NextResponse.json({
          success: false,
          error: `Unknown action: ${action}`,
        }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    }, { status: 500 });
  }
}
