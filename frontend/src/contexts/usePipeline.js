// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useContext } from 'react';
import { PipelineContext } from './pipelineContextStore';

export function usePipeline() {
  const context = useContext(PipelineContext);
  if (!context) {
    throw new Error('usePipeline must be used within a PipelineProvider');
  }
  return context;
}
