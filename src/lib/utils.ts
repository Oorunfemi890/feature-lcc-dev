
export class Utility {
    static getSafeValue = (value: string | number | boolean | string[] | undefined): string => {
        if (Array.isArray(value)) return value.join(', ');
        if (!value) return ''
        return String(value);
    };

    static formatDate = (dateValue: string | number | boolean | string[] | undefined): string => {
        if (Array.isArray(dateValue)) {
            return dateValue[0] ? new Date(dateValue[0]).toLocaleDateString() : 'Invalid Date';
        }

        if (dateValue == undefined) return ''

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

