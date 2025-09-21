import { EventEmitter } from 'node:events';
export const bus = new EventEmitter();

bus.on('task:created', p => console.log('[EVENT] task:created', p));
bus.on('task:updated', p => console.log('[EVENT] task:updated', p));
bus.on('task:deleted', p => console.log('[EVENT] task:deleted', p));