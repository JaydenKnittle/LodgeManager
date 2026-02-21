import { collection, onSnapshot } from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/firebase';

const Map = () => {
    const [buildings, setBuildings] = useState([]);
    const [selectedBuilding, setSelectedBuilding] = useState(null);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsub = onSnapshot(collection(db, 'buildings'), (snap) => {
            setBuildings(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return unsub;
    }, []);

    const handleBuildingClick = (building) => {
        setSelectedBuilding(building);
        setSelectedRoom(null);
    };

    const handleRoomClick = (room) => {
        setSelectedRoom(room);
    };

    const handleBookNow = () => {
        navigate(`/room/${selectedRoom.id}`);
    };

    return (
        <div className="relative w-full h-screen bg-gray-900 overflow-hidden">

            {/* Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
                {/* Grid lines for map feel */}
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}
                />
            </div>

            {/* Title */}
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10">
                <h1 className="text-white text-3xl font-bold tracking-widest drop-shadow-lg">
                    Lodge Map
                </h1>
            </div>

            {/* Buildings on Map */}
            {buildings.map((building) => (
                <motion.div
                    key={building.id}
                    className="absolute cursor-pointer"
                    style={{ left: `${building.x}%`, top: `${building.y}%` }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBuildingClick(building)}
                >
                    <div className="relative">
                        {/* Building Icon */}
                        <div className="w-16 h-16 bg-amber-600 rounded-lg shadow-2xl flex items-center justify-center border-2 border-amber-400">
                            <span className="text-2xl">🏨</span>
                        </div>
                        {/* Building Name */}
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                            <span className="text-white text-xs font-semibold bg-black bg-opacity-50 px-2 py-1 rounded">
                                {building.name}
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}

            {/* Building Panel — slides in from right */}
            <AnimatePresence>
                {selectedBuilding && !selectedRoom && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="absolute right-0 top-0 h-full w-80 bg-gray-900 bg-opacity-95 shadow-2xl z-20 overflow-y-auto"
                    >
                        <div className="p-6">
                            <button
                                onClick={() => setSelectedBuilding(null)}
                                className="text-gray-400 hover:text-white mb-4 flex items-center gap-2"
                            >
                                ← Back to Map
                            </button>
                            <h2 className="text-white text-2xl font-bold mb-2">
                                {selectedBuilding.name}
                            </h2>
                            <p className="text-gray-400 text-sm mb-6">
                                {selectedBuilding.description}
                            </p>
                            <h3 className="text-amber-400 font-semibold mb-3">Available Rooms</h3>
                            <div className="space-y-3">
                                {(selectedBuilding.rooms || []).map((room) => (
                                    <motion.div
                                        key={room.id}
                                        whileHover={{ scale: 1.02 }}
                                        onClick={() => handleRoomClick(room)}
                                        className="bg-gray-800 rounded-lg p-4 cursor-pointer border border-gray-700 hover:border-amber-500 transition-colors"
                                    >
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-white font-medium">{room.name}</p>
                                                <p className="text-gray-400 text-sm">{room.type}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-amber-400 font-bold">N${room.price}</p>
                                                <p className="text-gray-500 text-xs">per night</p>
                                            </div>
                                        </div>
                                        <div className={`mt-2 text-xs px-2 py-1 rounded inline-block ${room.available ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
                                            {room.available ? 'Available' : 'Occupied'}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Room Detail Panel — zooms in */}
            <AnimatePresence>
                {selectedRoom && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="absolute inset-0 z-30 flex items-center justify-center bg-black bg-opacity-70"
                    >
                        <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
                            {/* Room Image */}
                            <div className="w-full h-48 bg-gray-800 flex items-center justify-center">
                                {selectedRoom.photos && selectedRoom.photos[0] ? (
                                    <img src={selectedRoom.photos[0]} alt={selectedRoom.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-6xl">🛏️</span>
                                )}
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h2 className="text-white text-2xl font-bold">{selectedRoom.name}</h2>
                                        <p className="text-gray-400">{selectedRoom.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-amber-400 text-2xl font-bold">N${selectedRoom.price}</p>
                                        <p className="text-gray-500 text-sm">per night</p>
                                    </div>
                                </div>

                                <p className="text-gray-300 text-sm mb-4">{selectedRoom.description}</p>

                                {/* Amenities */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {(selectedRoom.amenities || []).map((amenity, i) => (
                                        <span key={i} className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">
                                            {amenity}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setSelectedRoom(null)}
                                        className="flex-1 py-3 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handleBookNow}
                                        className="flex-1 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold transition-colors"
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Map;