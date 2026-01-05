import { ref } from 'vue'
import { db } from '../firebase/config'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore'

const events = ref([])
const activeEvent = ref(null)

export const useEvents = () => {
  /**
   * Buscar todos os eventos
   */
  const getAllEvents = async () => {
    try {
      const eventsRef = collection(db, 'events')
      const q = query(eventsRef, orderBy('date', 'desc'))
      const snapshot = await getDocs(q)
      
      events.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date?.toDate() || new Date()
      }))
      
      return events.value
    } catch (error) {
      console.error('Error fetching events:', error)
      throw error
    }
  }

  /**
   * Buscar evento ativo
   */
  const getActiveEvent = async () => {
    try {
      const eventsRef = collection(db, 'events')
      const q = query(eventsRef, where('active', '==', true))
      const snapshot = await getDocs(q)
      
      if (!snapshot.empty) {
        const eventDoc = snapshot.docs[0]
        activeEvent.value = {
          id: eventDoc.id,
          ...eventDoc.data(),
          date: eventDoc.data().date?.toDate() || new Date()
        }
        return activeEvent.value
      }
      
      return null
    } catch (error) {
      console.error('Error fetching active event:', error)
      throw error
    }
  }

  /**
   * Criar novo evento
   */
  const createEvent = async (eventData) => {
    try {
      const eventRef = doc(collection(db, 'events'))
      
      await setDoc(eventRef, {
        name: eventData.name,
        date: Timestamp.fromDate(new Date(eventData.date)),
        zones: eventData.zones || ['VIP', 'Bar', 'Entrada', 'Palco'],
        active: eventData.active || false,
        createdAt: Timestamp.now()
      })

      return eventRef.id
    } catch (error) {
      console.error('Error creating event:', error)
      throw error
    }
  }

  /**
   * Atualizar evento existente
   */
  const updateEvent = async (eventId, updates) => {
    try {
      const eventRef = doc(db, 'events', eventId)
      
      const updateData = { ...updates }
      if (updates.date) {
        updateData.date = Timestamp.fromDate(new Date(updates.date))
      }
      updateData.updatedAt = Timestamp.now()

      await updateDoc(eventRef, updateData)
    } catch (error) {
      console.error('Error updating event:', error)
      throw error
    }
  }

  /**
   * Ativar um evento (desativa todos os outros)
   */
  const activateEvent = async (eventId) => {
    try {
      // Desativar todos os eventos
      const eventsSnapshot = await getDocs(collection(db, 'events'))
      const updatePromises = eventsSnapshot.docs.map(doc => 
        updateDoc(doc.ref, { active: false })
      )
      await Promise.all(updatePromises)

      // Ativar o evento selecionado
      const eventRef = doc(db, 'events', eventId)
      await updateDoc(eventRef, { active: true })
    } catch (error) {
      console.error('Error activating event:', error)
      throw error
    }
  }

  /**
   * Adicionar zona a um evento
   */
  const addZoneToEvent = async (eventId, zoneName) => {
    try {
      const eventRef = doc(db, 'events', eventId)
      const eventDoc = await getDoc(eventRef)
      
      if (eventDoc.exists()) {
        const currentZones = eventDoc.data().zones || []
        if (!currentZones.includes(zoneName)) {
          await updateDoc(eventRef, {
            zones: [...currentZones, zoneName],
            updatedAt: Timestamp.now()
          })
        }
      }
    } catch (error) {
      console.error('Error adding zone:', error)
      throw error
    }
  }

  /**
   * Remover zona de um evento
   */
  const removeZoneFromEvent = async (eventId, zoneName) => {
    try {
      const eventRef = doc(db, 'events', eventId)
      const eventDoc = await getDoc(eventRef)
      
      if (eventDoc.exists()) {
        const currentZones = eventDoc.data().zones || []
        await updateDoc(eventRef, {
          zones: currentZones.filter(z => z !== zoneName),
          updatedAt: Timestamp.now()
        })
      }
    } catch (error) {
      console.error('Error removing zone:', error)
      throw error
    }
  }

  return {
    events,
    activeEvent,
    getAllEvents,
    getActiveEvent,
    createEvent,
    updateEvent,
    activateEvent,
    addZoneToEvent,
    removeZoneFromEvent
  }
}
