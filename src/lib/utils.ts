
export class Utility {
    static getSafeValue = (value: string | number | boolean | string[]): string => {
        if (Array.isArray(value)) return value.join(', ');
        return String(value);
    };

    static formatDate = (dateValue: string | number | boolean | string[]): string => {
        if (Array.isArray(dateValue)) {
            return dateValue[0] ? new Date(dateValue[0]).toLocaleDateString() : 'Invalid Date';
        }

        try {
            const dateString = String(dateValue);
            const date = new Date(dateString);

            if (isNaN(date.getTime())) {
                return 'Invalid Date';
            }

            return date.toLocaleDateString();
        } catch (error) {
            return 'Invalid Date';
        }
    };
}

