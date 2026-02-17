import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    reviews: number;
    stock: number;
    specs: Record<string, string>;
}

interface ProductsState {
    items: Product[];
    loading: boolean;
    error: string | null;
    selectedCategory: string | null;
}

const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Premium Wireless Headphones',
        description: 'Experience crystal clear sound with our flagship wireless headphones featuring active noise cancellation.',
        price: 15499.00,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
        category: 'Electronics',
        rating: 4.8,
        reviews: 128,
        stock: 15,
        specs: {
            'Battery Life': '30 Hours',
            'Connection': 'Bluetooth 5.0',
            'Noise Cancellation': 'Active'
        }
    },
    {
        id: '101',
        name: 'Quantum Workstation Pro',
        description: 'The ultimate power for creators. Featuring the latest M-series chip and Liquid Retina XDR display.',
        price: 124999.00,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
        category: 'Computing',
        rating: 5.0,
        reviews: 45,
        stock: 5,
        specs: {
            'Processor': 'Ultra 24-Core',
            'Memory': '64GB Unified',
            'Storage': '2TB SSD'
        }
    },
    {
        id: '2',
        name: 'Smart Designer Watch',
        description: 'A perfect blend of style and technology. Track your fitness and stay connected in style.',
        price: 14999.00,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
        category: 'Accessories',
        rating: 4.6,
        reviews: 85,
        stock: 24,
        specs: {
            'Display': 'AMOLED',
            'Water Resistance': '50m',
            'Heart Rate': 'Yes'
        }
    },
    {
        id: '102',
        name: 'Sonic Master Studio',
        description: 'Professional grade monitor speakers for the most demanding audiophiles and producers.',
        price: 45999.00,
        image: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?w=800&q=80',
        category: 'Audio',
        rating: 4.9,
        reviews: 32,
        stock: 10,
        specs: {
            'Output': '200W RMS',
            'Frequency': '35Hz - 22kHz',
            'Input': 'XLR / TRS'
        }
    },
    {
        id: '3',
        name: 'Professional Camera Lens',
        description: 'Capture stunning details with our high-precision lens designed for professional photographers.',
        price: 34999.00,
        image: 'https://images.unsplash.com/photo-1617005082133-548c4ea2e935?w=800&q=80',
        category: 'Photography',
        rating: 4.9,
        reviews: 42,
        stock: 8,
        specs: {
            'Focal Length': '85mm',
            'Aperture': 'f/1.4',
            'Mount': 'Full Frame'
        }
    },
    {
        id: '103',
        name: 'Aura Smart Desk Lamp',
        description: 'Intelligent lighting that adapts to your environment and schedule for maximum productivity.',
        price: 8499.00,
        image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80',
        category: 'Living',
        rating: 4.7,
        reviews: 64,
        stock: 20,
        specs: {
            'Brightness': '1200 Lumens',
            'Color Temp': '2700K - 6500K',
            'Smart Home': 'HomeKit / Alexa'
        }
    },
    {
        id: '4',
        name: 'Ergonomic Mechanical Keyboard',
        description: 'Type in comfort all day with tactile switches and customizable RGB lighting.',
        price: 9499.00,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
        category: 'Electronics',
        rating: 4.7,
        reviews: 210,
        stock: 30,
        specs: {
            'Switches': 'Cherry MX Brown',
            'Backlight': 'RGB',
            'Connection': 'USB-C'
        }
    },
    {
        id: '104',
        name: 'Titan Gaming Console',
        description: 'Next-generation gaming power with 8K support and blazing fast loading times.',
        price: 28999.00,
        image: 'https://images.unsplash.com/photo-1605906302474-f60df494fb3f?w=800&q=80',
        category: 'Gaming',
        rating: 4.9,
        reviews: 1540,
        stock: 12,
        specs: {
            'Resolution': 'Up to 8K',
            'Storage': '1TB NVMe',
            'Controller': 'Haptic Dual'
        }
    },
    {
        id: '105',
        name: 'Horizon Ultrawide Monitor',
        description: 'Immerse yourself in your work or play with this stunning 49-inch curved display.',
        price: 54999.00,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80',
        category: 'Computing',
        rating: 4.8,
        reviews: 89,
        stock: 7,
        specs: {
            'Panel': 'QD-OLED',
            'Refresh Rate': '240Hz',
            'Curvature': '1000R'
        }
    },
    {
        id: '106',
        name: 'Apex Fitness Tracker Pro',
        description: 'Military-grade durability with advanced biometric tracking for elite athletes.',
        price: 18999.00,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e3fd01c?w=800&q=80',
        category: 'Wearables',
        rating: 4.7,
        reviews: 245,
        stock: 18,
        specs: {
            'Battery': '28 Days',
            'GPS': 'Dual-Band',
            'Sensors': 'ECG / SpO2'
        }
    },
    {
        id: '107',
        name: 'Nebula Smart Glasses',
        description: 'The future of augmented reality. Seamlessly blend digital info with the physical world.',
        price: 32999.00,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
        category: 'Wearables',
        rating: 4.5,
        reviews: 12,
        stock: 4,
        specs: {
            'Display': 'Micro-LED',
            'OS': 'VisionOS 2.0',
            'Weight': '75g'
        }
    },
    {
        id: '108',
        name: 'Zenith Electric Desk',
        description: 'Premium walnut finish with silent dual motors for the perfect standing desk experience.',
        price: 38499.00,
        image: 'https://images.unsplash.com/photo-1518455027359-f30a90586e9?w=800&q=80',
        category: 'Living',
        rating: 4.9,
        reviews: 56,
        stock: 9,
        specs: {
            'Material': 'Solid Walnut',
            'Height Range': '65cm - 130cm',
            'Load Capacity': '150kg'
        }
    }
];

const initialState: ProductsState = {
    items: mockProducts,
    loading: false,
    error: null,
    selectedCategory: null,
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setCategory(state: ProductsState, action: PayloadAction<string | null>) {
            state.selectedCategory = action.payload;
        },
    },
});

export const { setCategory } = productsSlice.actions;
export default productsSlice.reducer;
