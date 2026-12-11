import {
  collection,
  collectionGroup,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc
} from 'firebase/firestore'
import { getFirebase } from '@/lib/firebase'
import type { Task, Subtask } from '@/domain/task'
import type { TaskRepository } from './taskRepository'

function tasksCol(uid: string) {
  const { db } = getFirebase()
  return collection(db, 'users', uid, 'tasks')
}

function taskDoc(uid: string, taskId: string) {
  const { db } = getFirebase()
  return doc(db, 'users', uid, 'tasks', taskId)
}

function sanitizeSubtasks(subtasks: Subtask[] | undefined): Subtask[] {
  return (subtasks ?? []).map((s, index) => ({
    id: s.id,
    nome: s.nome,
    completed: Boolean(s.completed),
    order: typeof s.order === 'number' ? s.order : index
  }))
}

function fromDoc(id: string, data: any): Task {
  return {
    id,
    nome: data.nome ?? '',
    descricao: data.descricao ?? '',
    data: data.data ?? '',
    subtasks: sanitizeSubtasks(data.subtasks),
    order: typeof data.order === 'number' ? data.order : 0,
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : data.createdAt?.toDate?.()?.toISOString?.() ?? '',
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : data.updatedAt?.toDate?.()?.toISOString?.() ?? ''
  }
}

function toDoc(task: Task) {
  return {
    nome: task.nome,
    descricao: task.descricao,
    data: task.data,
    subtasks: sanitizeSubtasks(task.subtasks),
    order: task.order ?? 0,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    updatedAtServer: serverTimestamp()
  }
}

/** Move tarefas gravadas em outros usuários (como `local`) para a conta autenticada. */
export async function claimLegacyTasks(targetUid: string): Promise<void> {
  const { db } = getFirebase()
  const snap = await getDocs(query(collectionGroup(db, 'tasks')))
  for (const item of snap.docs) {
    const ownerId = item.ref.parent.parent?.id
    if (!ownerId || ownerId === targetUid) continue
    await setDoc(doc(db, 'users', targetUid, 'tasks', item.id), item.data(), { merge: true })
    await deleteDoc(item.ref)
  }
}

export const firestoreTaskRepository: TaskRepository = {
  subscribe(uid, onChange, onError) {
    const q = query(tasksCol(uid), orderBy('createdAt', 'desc'))
    return onSnapshot(
      q,
      (snap: any) => {
        const tasks = snap.docs.map((d: any) => fromDoc(d.id, d.data()))
        onChange(tasks)
      },
      (err: unknown) => onError(err)
    )
  },

  async create(uid, task) {
    await setDoc(taskDoc(uid, task.id), {
      ...toDoc(task),
      createdAtServer: serverTimestamp()
    })
  },

  async update(uid, task) {
    await updateDoc(taskDoc(uid, task.id), toDoc(task))
  },

  async remove(uid, taskId) {
    await deleteDoc(taskDoc(uid, taskId))
  }
}
