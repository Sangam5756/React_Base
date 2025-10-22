// hooks/useQuestions.js
import { useState, useEffect } from 'react';
import { BaseUrl } from '../constants/api';
import axios from 'axios';

export const useQuestions = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchQuestions = async () => {
        try {
            const data = await axios.get(BaseUrl + '/feed/public');
            
            console.log(data);
            if (data.success) {
                setQuestions(data.data);
            }
        } catch (error) {
            console.error('Error fetching questions:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    return { questions, loading };
};
