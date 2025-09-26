import React, { useState } from "react";
import Modal from "@components/common/Modal/Modal";
import { CommonModalProps, MemberData } from "@interface";
import { Utility } from '@lib/utils';
const  {getSafeValue,formatDate }= Utility
// Define the member data type


const MemberProfileModal = ({ isOpen, onClose }: CommonModalProps) => {
    const [searchEmail, setSearchEmail] = useState<string>('');
    const [memberData, setMemberData] = useState<MemberData | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editData, setEditData] = useState<MemberData>({} as MemberData);

    // Mock member data (in real app, this would be from database)
    const mockMember: MemberData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@email.com',
        phone: '(555) 123-4567',
        address: '123 Main St, Your City',
        dateOfBirth: '1985-06-15',
        maritalStatus: 'married',
        occupation: 'Teacher',
        memberSince: '2020-01-15',
        interests: ['Youth Ministry', 'Choir']
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchEmail === 'john.doe@email.com') {
            setMemberData(mockMember);
            setEditData(mockMember);
        } else {
            alert('Member not found. Try: john.doe@email.com');
        }
    };

    const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Updated member data:', editData);
        setMemberData(editData);
        setIsEditing(false);
        alert('Member profile updated successfully!');
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Member Profile Management">
            <div className="space-y-4">
                {!memberData ? (
                    <form onSubmit={handleSearch} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Search by Email Address</label>
                            <input
                                type="email"
                                required
                                value={searchEmail}
                                onChange={(e) => setSearchEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                placeholder="Enter member's email address"
                            />
                            <p className="text-xs text-gray-500 mt-1">Demo: Try john.doe@email.com</p>
                        </div>
                        <button
                            type="submit"
                            className="w-full px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                        >
                            🔍 Search Member
                        </button>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-gray-900">
                                {memberData.firstName} {memberData.lastName}
                            </h3>
                            <div className="space-x-2">
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-200 text-sm"
                                    >
                                        ✏️ Edit
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="px-3 py-1 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200 text-sm"
                                    >
                                        Cancel
                                    </button>
                                )}
                                <button
                                    onClick={() => { setMemberData(null); setSearchEmail(''); }}
                                    className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm"
                                >
                                    🔍 New Search
                                </button>
                            </div>
                        </div>

                        {isEditing ? (
                            <form onSubmit={handleUpdate} className="space-y-3">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                        <input
                                            type="text"
                                            value={getSafeValue(editData.firstName)}
                                            onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                        <input
                                            type="text"
                                            value={getSafeValue(editData.lastName)}
                                            onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input
                                        type="tel"
                                        value={getSafeValue(editData.phone)}
                                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                    <textarea
                                        value={getSafeValue(editData.address)}
                                        onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 h-16 resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                                    <input
                                        type="text"
                                        value={getSafeValue(editData.occupation)}
                                        onChange={(e) => setEditData({ ...editData, occupation: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                                >
                                    💾 Save Changes
                                </button>
                            </form>
                        ) : (
                            <div className="space-y-3">
                                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                    <p><strong>Email:</strong> {memberData.email}</p>
                                    <p><strong>Phone:</strong> {memberData.phone}</p>
                                    <p><strong>Address:</strong> {memberData.address}</p>
                                    <p><strong>Date of Birth:</strong> {formatDate(memberData.dateOfBirth)}</p>
                                    <p><strong>Marital Status:</strong> {memberData.maritalStatus}</p>
                                    <p><strong>Occupation:</strong> {memberData.occupation}</p>
                                    <p><strong>Member Since:</strong> {formatDate(memberData.memberSince)}</p>
                                    <p><strong>Ministry Interests:</strong> {getSafeValue(memberData.interests)}</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default MemberProfileModal;