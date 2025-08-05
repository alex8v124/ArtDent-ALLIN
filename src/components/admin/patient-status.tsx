"use client";

import React from 'react';
import { User } from 'lucide-react';

const PatientStatus = () => {
    return (
        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700">
            <User className="h-5 w-5" />
        </div>
    );
};

export default PatientStatus;
