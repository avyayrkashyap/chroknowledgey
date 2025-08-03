const { createApp } = Vue;

createApp({
    data() {
        return {
            events: [],
            currentEvent: null,
            loading: false,
            error: null,
            cachedObjectIds: [],
            lastFetchTime: 0,
            imageLoading: false,
            imageError: false
        };
    },
    
    methods: {
        async loadRandomArtEvent() {
            this.loading = true;
            this.error = null;
            this.currentEvent = null;
            this.imageLoading = false;
            this.imageError = false;
            
            try {
                // Check if we need to fetch object IDs (cache for 1 hour)
                const now = Date.now();
                if (this.cachedObjectIds.length === 0 || (now - this.lastFetchTime) > 3600000) {
                    await this.fetchObjectIds();
                }
                
                let attempts = 0;
                const maxAttempts = 5; // Reduced from 10 to save resources
                
                while (attempts < maxAttempts) {
                    try {
                        // Get a random object ID from cached list
                        const randomIndex = Math.floor(Math.random() * this.cachedObjectIds.length);
                        const randomObjectId = this.cachedObjectIds[randomIndex];
                        
                        // Fetch the specific object details
                        const objectResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomObjectId}`);
                        
                        if (!objectResponse.ok) {
                            throw new Error(`HTTP error! status: ${objectResponse.status}`);
                        }
                        
                        const objectData = await objectResponse.json();
                        
                        // Check if the object has a valid year and image
                        const year = this.extractYearFromObjectDate(objectData.objectDate);
                        
                        if (year && year > 0 && year < 2025 && objectData.primaryImage) {
                            // Transform the Met Museum data to our format
                            const transformedEvent = {
                                id: `met-${objectData.objectID}`,
                                title: objectData.title || 'Untitled Artwork',
                                date: new Date(year, 0, 1), // Use January 1st of the year
                                primaryImage: objectData.primaryImage
                            };
                            
                            this.events = [transformedEvent];
                            this.currentEvent = transformedEvent;
                            this.imageLoading = true;
                            break; // Successfully found an event with a valid year and image
                        } else {
                            // Try again with a different object
                            attempts++;
                            continue;
                        }
                        
                    } catch (error) {
                        console.error('Error fetching art event:', error);
                        attempts++;
                        
                        if (attempts >= maxAttempts) {
                            throw error;
                        }
                    }
                }
                
                if (attempts >= maxAttempts) {
                    throw new Error('Unable to find an artwork with a valid year and image');
                }
                
            } catch (error) {
                console.error('Error fetching art event:', error);
                this.error = 'Failed to load art event. Using sample data instead.';
                
                // Fallback to sample art event
                this.events = [this.getSampleArtEvent()];
                this.currentEvent = this.events[0];
                this.imageLoading = true;
            } finally {
                this.loading = false;
            }
        },
        
        async fetchObjectIds() {
            try {
                const response = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                this.cachedObjectIds = data.objectIDs || [];
                this.lastFetchTime = Date.now();
                
                console.log(`Cached ${this.cachedObjectIds.length} object IDs`);
            } catch (error) {
                console.error('Error fetching object IDs:', error);
                // Use a smaller fallback list if API fails
                this.cachedObjectIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
            }
        },
        
        handleImageLoad() {
            this.imageLoading = false;
            this.imageError = false;
        },
        
        handleImageError() {
            this.imageLoading = false;
            this.imageError = true;
        },
        
        extractYearFromObjectDate(objectDate) {
            if (!objectDate) return null;
            
            // Handle various date formats from the Met API
            const dateString = objectDate.toString();
            
            // Look for 4-digit year patterns
            const yearPatterns = [
                /(\d{4})/, // Simple 4-digit year
                /(\d{4})\s*[-–]\s*(\d{4})/, // Year range like "1900-1950"
                /(\d{4})\s*or\s*(\d{4})/, // "1900 or 1901"
                /ca\.\s*(\d{4})/, // "ca. 1900"
                /c\.\s*(\d{4})/, // "c. 1900"
                /(\d{4})\s*BCE/, // "1000 BCE"
                /(\d{4})\s*BC/, // "1000 BC"
                /(\d{4})\s*CE/, // "1000 CE"
                /(\d{4})\s*AD/ // "1000 AD"
            ];
            
            for (const pattern of yearPatterns) {
                const match = dateString.match(pattern);
                if (match) {
                    let year = parseInt(match[1]);
                    
                    // Handle BCE/BC dates (convert to negative)
                    if (dateString.includes('BCE') || dateString.includes('BC')) {
                        year = -year;
                    }
                    
                    // Validate year is reasonable
                    if (year > -5000 && year < 2025) {
                        return year;
                    }
                }
            }
            
            return null;
        },
        
        getSampleArtEvent() {
            return {
                id: 'sample-art-1',
                title: 'Starry Night',
                date: new Date('1889-06-01'),
                primaryImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
            };
        },
        
        formatYear(date) {
            return new Date(date).getFullYear();
        }
    },
    
    mounted() {
        // Auto-load a random art event when the app starts
        this.loadRandomArtEvent();
    }
}).mount('#app'); 