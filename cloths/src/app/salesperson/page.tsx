'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { useToast } from '@/components/Toast';
import { useShowroom } from '@/components/ShowroomContext';
import { 
  Users, CheckCircle2, AlertTriangle, Box, Bell, BellOff, Plus, Edit2, 
  Trash2, Upload, FileSpreadsheet, Loader2, RefreshCw, X, Sparkles, MapPin,
  ImageOff
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import ImageWithFallback from '@/components/ImageWithFallback';
import AnimatedBackground from '@/components/AnimatedBackground';

const verifiedImagePools = {
  mensTops: [
    'photo-1596755094514-f87e34085b2c', 'photo-1602810318383-e386cc2a3ccf', 'photo-1620012253295-c05518e993be',
    'photo-1603252109303-2751441dd157', 'photo-1583743814966-8936f5b7be1a', 'photo-1618354691373-d851c5c3a990',
    'photo-1523381210434-271e8be1f52b', 'photo-1562157873-818bc0726f68', 'photo-1492562080023-ab3db95bfbce',
    'photo-1489987707025-afc232f7ea0f', 'photo-1507679799987-c73779587ccf', 'photo-1484515991647-c5760fcecfc7',
    'photo-1519085360753-af0119f7cbe7', 'photo-1504593811423-6dd665756598', 'photo-1521572267360-ee0c2909d518',
    'photo-1503342217505-b0a15ec3261c', 'photo-1581655353564-df123a1eb820', 'photo-1576566588028-4147f3842f27',
    'photo-1495105787522-5334e3ffa0ef', 'photo-1555529669-e69e7aa0ba9a'
  ],
  mensBottoms: [
    'photo-1542272604-787c3835535d', 'photo-1541099649105-f69ad21f3246', 'photo-1516257984-b1b4d707412e',
    'photo-1594633312681-425c7b97ccd1', 'photo-1604176354204-9268737828e4', 'photo-1475178626620-a4d074967452',
    'photo-1582562124811-c09040d0a901', 'photo-1607513746994-51f731a20990', 'photo-1551854838-212c50b4c184',
    'photo-1511556532299-8f662fc26c06', 'photo-1565084888279-aca607ecad0c', 'photo-1506630448388-4e683c67ddb0',
    'photo-1517423568366-8b83523034fd', 'photo-1496345875659-11f7dd282d1d', 'photo-1520699049698-acd2fccb8cc8',
    'photo-1517462964-21fdcec3f25b', 'photo-1517841905240-472988babdf9', 'photo-1500648767791-00dcc994a43e',
    'photo-1534528741775-53994a69daeb', 'photo-1539571696357-5a69c17a67c6'
  ],
  womensTops: [
    'photo-1566174053879-31528523f8ae', 'photo-1612336307429-8a898d10e223', 'photo-1595777457583-95e059d581b8',
    'photo-1618935528620-4b236b1b6326', 'photo-1572804013309-59a88b7e92f1', 'photo-1515886657613-9f3515b0c78f',
    'photo-1534126511673-b6899657816a', 'photo-1494790108377-be9c29b29330', 'photo-1524504388940-b1c1722653e1',
    'photo-1554412930-a30999557ec4', 'photo-1508214751196-bcfd4ca60f91', 'photo-1549064492-8514e2d439fc',
    'photo-1544005313-94ddf0286df2', 'photo-1488426862026-3ee34a7d66df', 'photo-1509631179647-0177331693ae',
    'photo-1517841905240-472988babdf9', 'photo-1526512340740-9217d0159da9', 'photo-1531746020798-e6953c6e8e04',
    'photo-1542838132-92c53300491e', 'photo-1546961329-78bef0414d7c'
  ],
  womensBottoms: [
    'photo-1541099649105-f69ad21f3246', 'photo-1506627551833-255d6480dc53', 'photo-1556905055-8f358a7a47b2',
    'photo-1582562124811-c09040d0a901', 'photo-1517462964-21fdcec3f25b', 'photo-1516257984-b1b4d707412e',
    'photo-1594633312681-425c7b97ccd1', 'photo-1604176354204-9268737828e4', 'photo-1475178626620-a4d074967452',
    'photo-1607513746994-51f731a20990', 'photo-1565084888279-aca607ecad0c', 'photo-1515886657613-9f3515b0c78f',
    'photo-1534126511673-b6899657816a', 'photo-1546961329-78bef0414d7c', 'photo-1542838132-92c53300491e',
    'photo-1509631179647-0177331693ae', 'photo-1508214751196-bcfd4ca60f91', 'photo-1506630448388-4e683c67ddb0',
    'photo-1496345875659-11f7dd282d1d', 'photo-1520699049698-acd2fccb8cc8'
  ],
  womensEthnic: [
    'photo-1610030469983-98e550d6193c', 'photo-1617627143750-d86bc21e42bb', 'photo-1583391733956-3750e0ff4e8b',
    'photo-1610030470298-0c6ad97c5553', 'photo-1608748010899-18f300247112', 'photo-1609357605129-26f69add5d6e',
    'photo-1610030469668-93535c17b6b3', 'photo-1610030469944-53955b69d72d', 'photo-1608748227653-bfe36b3c9597',
    'photo-1609357604921-2e650050dfb0', 'photo-1610030469850-25c1737be708', 'photo-1608748028784-ea23df1f0417',
    'photo-1610030469992-805177265be0', 'photo-1608748028246-ffea72ff1266', 'photo-1609357604580-c119280d4db0',
    'photo-1610030469675-7b561c28c8ef', 'photo-1608748028383-df810332f7a0', 'photo-1608748028564-f6df41c2c31e',
    'photo-1610030470395-cb41dd149ec9', 'photo-1608748028886-fdf9253457a4'
  ],
  outerwear: [
    'photo-1551028719-00167b16eac5', 'photo-1591047139829-d91aecb6caea', 'photo-1543163521-1bf539c55dd2',
    'photo-1539571696357-5a69c17a67c6', 'photo-1556821840-3a63f95609a7', 'photo-1483985988355-763728e1935b',
    'photo-1485968579580-b6d095142e6e', 'photo-1544022613-e87ca75a784a', 'photo-1520975954732-35dd22299614',
    'photo-1551028530-bc2c8d234a5d', 'photo-1548883354-7622d03aca27', 'photo-1551028682-be2bdfb72044',
    'photo-1516257984-b1b4d707412e', 'photo-1591047139829-d91aecb6caea', 'photo-1548624313-0396c75e4b1a',
    'photo-1505022610485-0249ba5b3675', 'photo-1578932750294-f5075e85f44a', 'photo-1578932750355-5eb30fc3b53f',
    'photo-1545291730-f186ee72409f', 'photo-1548123378-b7b55142cc5d'
  ],
  kids: [
    'photo-1519457431-44ccd64a579b', 'photo-1519242220831-09410926fbff', 'photo-1503919545889-aef636e10ad4',
    'photo-1513553404607-988bf2703777', 'photo-1560506840-ec33452239da', 'photo-1507652313519-d4e9174996dd',
    'photo-1543163521-1bf539c55dd2', 'photo-1596462502278-27bfdc403348', 'photo-1514090458221-65bb69af63e7',
    'photo-1607513746994-51f731a20990', 'photo-1518837695005-2083093ee35b', 'photo-1527871369852-eb58cb2b59f1',
    'photo-1537655780520-1e392edd816a', 'photo-1471286174890-9c112ffca5b4', 'photo-1526955471516-24e5a315e91d',
    'photo-1490902931801-d6f80ca94fe4', 'photo-1485546246426-74dc88dec4d9', 'photo-1519457431-44ccd64a579b',
    'photo-1533512900305-a83ec1dc2d53', 'photo-1537655780520-1e392edd816a'
  ],
  fabrics: [
    'photo-1584308666744-24d5c474f2ae', 'photo-1528459801416-a9e53bbf4e17', 'photo-1597481499750-3e6b22637e12',
    'photo-1606744824163-985d376605aa', 'photo-1545082161-cc7e411b98a3', 'photo-1579783900882-c0d3dad7b119',
    'photo-1506784983877-45594efa4cbe', 'photo-1574352067721-72d5913bd3d1', 'photo-1579783928591-7488e2b8b982',
    'photo-1582738411706-bfc8e691d1c2', 'photo-1588854337221-4cf9fa9e06ca', 'photo-1618220179428-22790b461013',
    'photo-1505691938895-1758d7feb511', 'photo-1600585154340-be6161a56a0c', 'photo-1540959733332-eab4deceeaf7',
    'photo-1581291518633-83b4ebd1d83e', 'photo-1582213782179-e0d53f98f2ca', 'photo-1583847268964-b28dc8f51f92',
    'photo-1616486338812-3dadae4b4ace', 'photo-1600585154526-990dced4db0d'
  ]
};


export default function SalespersonDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useShowroom();

  const [requests, setRequests] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'requests' | 'inventory' | 'analytics'>('requests');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Notification bells
  const [soundEnabled, setSoundEnabled] = useState(true);
  const prevRequestsLength = useRef(0);

  // Modals state
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  
  // Expanded form states
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('Premium Fashion');
  const [formPrice, setFormPrice] = useState('');
  const [formCategory, setFormCategory] = useState('Men'); // Gender
  const [formType, setFormType] = useState('Shirts'); // Clothing Category
  const [formFabric, setFormFabric] = useState('Cotton');
  const [formSleeve, setFormSleeve] = useState('Full Sleeve');
  const [formFit, setFormFit] = useState('Slim Fit');
  const [formPattern, setFormPattern] = useState('Plain');
  const [formOccasion, setFormOccasion] = useState('Casual');
  const [formSeason, setFormSeason] = useState('Summer');
  const [formDiscountType, setFormDiscountType] = useState('No Discount');
  const [formSizes, setFormSizes] = useState('S, M, L, XL');
  const [formColors, setFormColors] = useState('Black, White');
  const [formDescription, setFormDescription] = useState('');
  const [formStock, setFormStock] = useState('15');
  const [formRack, setFormRack] = useState('Rack A-1');
  const [formSection, setFormSection] = useState('General');
  const [formFloor, setFormFloor] = useState('1');
  const [formNewArrival, setFormNewArrival] = useState(false);
  const [formTrending, setFormTrending] = useState(false);
  const [formBestSeller, setFormBestSeller] = useState(false);
  const [formDiscount, setFormDiscount] = useState('0');
  const [formImages, setFormImages] = useState<string[]>([]);
  const [auditFilter, setAuditFilter] = useState<'All' | 'Alerts'>('All');

  // CSV uploader
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [uploadingCsv, setUploadingCsv] = useState(false);

  // Protect route
  useEffect(() => {
    if (user && user.role !== 'salesperson') {
      toast('error', 'Access Denied', 'Salesperson authorization required');
      router.push('/login');
    }
  }, [user]);

  useEffect(() => {
    fetchInitialData();
    const interval = setInterval(() => {
      pollRequests();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      await Promise.all([pollRequests(), fetchProducts()]);
    } finally {
      setLoading(false);
    }
  };

  const pollRequests = async () => {
    try {
      const res = await fetch('/api/requests');
      if (res.ok) {
        const data = await res.json();
        setRequests(data);

        const pendingCount = data.filter((r: any) => r.status === 'Pending').length;
        if (pendingCount > prevRequestsLength.current) {
          if (soundEnabled) playNotificationChime();
          toast('info', 'New Customer Request', 'A new customer has paged the showroom staff!');
        }
        prevRequestsLength.current = pendingCount;
      }
    } catch (e) {
      console.error("Failed to poll requests", e);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (e) {
      console.error("Failed to fetch products", e);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([pollRequests(), fetchProducts()]);
    setRefreshing(false);
    toast('success', 'Data Refreshed', 'Showroom inventories and request lists synchronized');
  };

  const playNotificationChime = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.12, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      playTone(523.25, ctx.currentTime, 0.35); // C5
      playTone(659.25, ctx.currentTime + 0.12, 0.45); // E5
    } catch (e) {
      console.warn("AudioContext chime failure", e);
    }
  };

  const handleCompleteRequest = async (id: string) => {
    try {
      const res = await fetch('/api/requests', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: 'Completed' })
      });
      if (res.ok) {
        toast('success', 'Request Completed', 'Customer ticket completed');
        pollRequests();
      } else {
        toast('error', 'Error', 'Failed to update request');
      }
    } catch (e) {
      toast('error', 'Network Error', 'Check your connection to showroom servers');
    }
  };

  const handleAutoGenerateImages = () => {
    const randomSig = `p-user-${Date.now()}`;
    let pool = verifiedImagePools.mensTops;
    const gen = formCategory;
    const typ = formType;
    
    if (gen === 'Women' || gen === 'Girls' || gen === 'Ethnic Wear') {
      if (typ === 'Sarees' || typ === 'Kurtis') {
        pool = verifiedImagePools.womensEthnic;
      } else if (['Jeans', 'Trousers', 'Shorts', 'Skirts', 'Leggings'].includes(typ)) {
        pool = verifiedImagePools.womensBottoms;
      } else {
        pool = verifiedImagePools.womensTops;
      }
    } else if (gen === 'Kids' || gen === 'Boys') {
      pool = verifiedImagePools.kids;
    } else {
      if (['Jeans', 'Trousers', 'Shorts'].includes(typ)) {
        pool = verifiedImagePools.mensBottoms;
      } else if (['Jackets', 'Coats', 'Blazers', 'Sweaters', 'Hoodies'].includes(typ)) {
        pool = verifiedImagePools.outerwear;
      } else {
        pool = verifiedImagePools.mensTops;
      }
    }

    const generated = [
      `https://images.unsplash.com/${pool[0 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-front`,
      `https://images.unsplash.com/${pool[1 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-back`,
      `https://images.unsplash.com/${pool[2 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-side`,
      `https://images.unsplash.com/${pool[3 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-zoom`,
      `https://images.unsplash.com/${verifiedImagePools.fabrics[0 % verifiedImagePools.fabrics.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-fabric`,
      `https://images.unsplash.com/${pool[4 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-model`,
      `https://images.unsplash.com/${pool[5 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-folded`,
      `https://images.unsplash.com/${pool[6 % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${randomSig}-lifestyle`
    ];

    setFormImages(generated);
    toast('success', 'Images Auto-generated', '8 unique verified fashion views populated successfully.');
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPrice || !formStock) {
      toast('error', 'Invalid Details', 'Please fill all mandatory fields');
      return;
    }

    const filteredImages = formImages.filter(url => url.trim().length > 0);
    if (filteredImages.length === 0) {
      toast('error', 'Missing Media', 'At least 1 valid image URL is required to save the product.');
      return;
    }

    const payload = {
      name: formName,
      brand: formBrand,
      price: Number(formPrice),
      category: formCategory,
      type: formType,
      fabric: formFabric,
      sleeveType: formSleeve,
      fitType: formFit,
      patternType: formPattern,
      occasion: formOccasion,
      season: formSeason,
      discountType: formDiscountType,
      sizes: formSizes.split(',').map(s => s.trim()),
      colors: formColors.split(',').map(c => c.trim()),
      description: formDescription,
      stock: Number(formStock),
      rack: formRack,
      section: formSection,
      floor: Number(formFloor),
      isNewArrival: formNewArrival,
      isTrending: formTrending,
      isBestSeller: formBestSeller,
      discount: Number(formDiscount),
      images: filteredImages,
      view360: [filteredImages[0], filteredImages[1] || filteredImages[0], filteredImages[2] || filteredImages[0], filteredImages[5] || filteredImages[0]]
    };

    try {
      let res;
      if (editingProduct) {
        res = await fetch(`/api/products/${editingProduct._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        toast('success', 'Inventory Updated', editingProduct ? 'Product edited successfully' : 'New garment registered successfully');
        setShowAddEditModal(false);
        fetchProducts();
      } else {
        const errData = await res.json();
        toast('error', 'Operation Failed', errData.error || 'Server rejected product configuration');
      }
    } catch (e) {
      toast('error', 'Network Error', 'Unable to reach showroom inventory service');
    }
  };

  const handleEditClick = (product: any) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormBrand(product.brand || 'Premium Fashion');
    setFormPrice(String(product.price));
    setFormCategory(product.category);
    setFormType(product.type);
    setFormFabric(product.fabric);
    setFormSleeve(product.sleeveType || 'Full Sleeve');
    setFormFit(product.fitType || 'Slim Fit');
    setFormPattern(product.patternType || 'Plain');
    setFormOccasion(product.occasion || 'Casual');
    setFormSeason(product.season || 'Summer');
    setFormDiscountType(product.discountType || 'No Discount');
    setFormSizes(product.sizes.join(', '));
    setFormColors(product.colors.join(', '));
    setFormDescription(product.description || '');
    setFormStock(String(product.stock));
    setFormRack(product.rack);
    setFormSection(product.section);
    setFormFloor(String(product.floor));
    setFormNewArrival(!!product.isNewArrival);
    setFormTrending(!!product.isTrending);
    setFormBestSeller(!!product.isBestSeller);
    setFormDiscount(String(product.discount || 0));
    setFormImages(product.images || []);
    setShowAddEditModal(true);
  };

  const handleAddNewClick = () => {
    setEditingProduct(null);
    setFormName('');
    setFormBrand('Premium Fashion');
    setFormPrice('');
    setFormCategory('Men');
    setFormType('Shirts');
    setFormFabric('Cotton');
    setFormSleeve('Full Sleeve');
    setFormFit('Slim Fit');
    setFormPattern('Plain');
    setFormOccasion('Casual');
    setFormSeason('Summer');
    setFormDiscountType('No Discount');
    setFormSizes('S, M, L, XL');
    setFormColors('Black, White');
    setFormDescription('');
    setFormStock('10');
    setFormRack('Rack A-1');
    setFormSection('Casual');
    setFormFloor('1');
    setFormNewArrival(true);
    setFormTrending(false);
    setFormBestSeller(false);
    setFormDiscount('0');
    setFormImages([]);
    setShowAddEditModal(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this clothing item?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        toast('success', 'Product Removed', 'Garment successfully deleted from inventory database');
        fetchProducts();
      } else {
        toast('error', 'Deletion Failed', 'Server rejected deletion request');
      }
    } catch (e) {
      toast('error', 'Network Failure', 'Unable to delete product');
    }
  };

  // CSV uploader
  const handleCsvUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvFile) return;

    setUploadingCsv(true);
    const reader = new FileReader();

    reader.onload = async (event) => {
      const text = event.target?.result as string;
      if (!text) {
        toast('error', 'Empty CSV', 'Uploaded file content is empty');
        setUploadingCsv(false);
        return;
      }

      const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length <= 1) {
        toast('error', 'Invalid CSV Format', 'CSV must contain headers');
        setUploadingCsv(false);
        return;
      }

      const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
      const parsedArray = [];

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
        const obj: any = {};
        headers.forEach((header, index) => {
          obj[header] = values[index];
        });
        
        // Parse comma separated values for colors/sizes
        if (obj.colors && typeof obj.colors === 'string') {
          obj.colors = obj.colors.split(';').map((s: string) => s.trim());
        }
        if (obj.sizes && typeof obj.sizes === 'string') {
          obj.sizes = obj.sizes.split(';').map((s: string) => s.trim());
        }
        parsedArray.push(obj);
      }

      try {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(parsedArray)
        });
        const data = await res.json();
        
        if (res.ok) {
          toast('success', 'Bulk Upload Completed', `Successfully imported ${data.count} items into database`);
          setCsvFile(null);
          fetchProducts();
        } else {
          toast('error', 'Bulk Upload Failed', data.error || 'Server rejected CSV rows');
        }
      } catch (err) {
        toast('error', 'Network Failure', 'Bulk upload network call failed');
      } finally {
        setUploadingCsv(false);
      }
    };

    reader.readAsText(csvFile);
  };

  // Analytics Helpers
  const categoryCounts = products.reduce((acc: any, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, { Men: 0, Women: 0, Kids: 0, Boys: 0, Girls: 0, Unisex: 0, 'Ethnic Wear': 0, 'Sportswear': 0 });

  const pieData = Object.keys(categoryCounts)
    .filter(name => categoryCounts[name] > 0)
    .map(name => ({
      name,
      value: categoryCounts[name]
    }));

  const COLORS = ['#d4af37', '#e5c158', '#52525b', '#b45309', '#a16207', '#3f3f46', '#27272a', '#18181b'];

  const pendingRequestsList = requests.filter(r => r.status === 'Pending');
  const completedRequestsList = requests.filter(r => r.status === 'Completed');
  const lowStockCount = products.filter(p => p.stock <= 5).length;

  const brands = ['Premium Fashion', 'Urban Style', 'Classic Wear', 'Royal Threads', 'Fashion Hub', 'Elite Collection', 'Trend Zone', 'Modern Outfit'];
  const sleeveTypes = ['Full Sleeve', 'Half Sleeve', 'Sleeveless', 'Three Quarter', 'Roll Up', 'Cap Sleeve', 'Bell Sleeve', 'Puff Sleeve'];
  const fitTypes = ['Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized', 'Skinny Fit', 'Straight Fit', 'Loose Fit', 'Tailored Fit'];
  const patternTypes = ['Plain', 'Printed', 'Checked', 'Striped', 'Floral', 'Abstract', 'Embroidered', 'Textured'];
  const occasions = ['Casual', 'Formal', 'Party Wear', 'Wedding', 'Festival', 'Office Wear', 'College Wear', 'Daily Wear'];
  const seasons = ['Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn', 'All Season', 'Festive Collection', 'Limited Edition'];
  const discountTypes = ['No Discount', '10% Off', '20% Off', '30% Off', '40% Off', 'Buy 1 Get 1', 'Festival Offer', 'Clearance Sale'];

  return (
    <div className="min-h-screen flex flex-col text-zinc-100 relative">
      <AnimatedBackground page={activeTab === 'analytics' ? 'owner' : 'salesperson'} />
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 z-10">
        
        {/* Dashboard Title */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-primary mb-1">Agent Station</h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Showroom Control Center</h3>
          </div>

          <div className="flex gap-3 items-center w-full sm:w-auto">
            {/* Audio bell */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                toast('info', 'Chime Alert Updated', soundEnabled ? 'Notification chime muted' : 'Notification chime enabled');
              }}
              className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 shadow-md"
            >
              {soundEnabled ? <Bell className="w-5 h-5 text-primary" /> : <BellOff className="w-5 h-5" />}
            </button>

            {/* Refresh */}
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 shadow-md"
            >
              <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
            </button>

            {/* Tab Swappers */}
            <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 shrink-0">
              <button
                onClick={() => setActiveTab('requests')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg ${
                  activeTab === 'requests' ? 'bg-primary text-zinc-950 font-black' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Requests ({pendingRequestsList.length})
              </button>
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg ${
                  activeTab === 'inventory' ? 'bg-primary text-zinc-950 font-black' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Inventory ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg ${
                  activeTab === 'analytics' ? 'bg-primary text-zinc-950 font-black' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Analytics
              </button>
            </div>
          </div>
        </header>

        {/* Analytics Highlights */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl glass-burgundy-premium">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active Alerts</span>
              <Users className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-black text-zinc-100">{pendingRequestsList.length}</p>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">Pending customer pages</p>
          </div>

          <div className="p-5 rounded-2xl glass-burgundy-premium">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Completed Today</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-zinc-100">{completedRequestsList.length}</p>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">Stylist calls completed</p>
          </div>

          <div className="p-5 rounded-2xl glass-burgundy-premium">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Low Stock Items</span>
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            </div>
            <p className="text-3xl font-black text-zinc-100">{lowStockCount}</p>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">Stock quantity &lt;= 5</p>
          </div>

          <div className="p-5 rounded-2xl glass-burgundy-premium">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active Products</span>
              <Box className="w-5 h-5 text-zinc-400" />
            </div>
            <p className="text-3xl font-black text-zinc-100">{products.length}</p>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">Registered catalog styles</p>
          </div>
        </section>

        {/* Tab display */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : (
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Requests logs */}
              {activeTab === 'requests' && (
                <motion.div
                  key="requestsTab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  {pendingRequestsList.length === 0 ? (
                    <div className="text-center py-20 rounded-3xl border border-white/5 bg-zinc-900/20 glass">
                      <CheckCircle2 className="w-12 h-12 text-emerald-500/30 mx-auto mb-4" />
                      <h3 className="font-bold text-lg mb-1">Queue Clear</h3>
                      <p className="text-sm text-zinc-500">No active stylist calls at this moment. You are fully caught up!</p>
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-6">
                      {pendingRequestsList.map((req) => (
                        <div
                          key={req._id}
                          className="glass-burgundy-premium rounded-2xl p-6 flex flex-col justify-between hover:border-primary/20 transition-colors"
                        >
                          <div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
                              <div>
                                <h4 className="font-extrabold text-sm text-zinc-200">Customer {req.customerNumber}</h4>
                                <p className="text-[9px] text-zinc-500 uppercase mt-0.5">
                                  {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                              </div>
                              <span className="px-2.5 py-1 rounded bg-rose-950/40 border border-rose-500/20 text-[9px] font-black text-rose-400 uppercase tracking-widest">
                                {req.priority} Priority
                              </span>
                            </div>

                            <div className="flex flex-col gap-3 mb-6">
                              {req.selectedProducts.map((p: any, idx: number) => (
                                <div key={idx} className="flex gap-3 items-center justify-between">
                                  <div className="flex gap-2 items-center">
                                    <div className="w-8 h-10 shrink-0 rounded overflow-hidden bg-zinc-900">
                                      <ImageWithFallback src={p.image} alt={p.name} fallbackText={p.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                      <p className="font-bold text-xs text-zinc-300 line-clamp-1">{p.name}</p>
                                      <p className="text-[9px] text-zinc-500 uppercase mt-0.5">
                                        Size: {p.size} | Color: {p.color} | Qty: {p.qty}
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="text-right text-[10px] font-bold text-primary flex items-center gap-1">
                                    <MapPin className="w-3 h-3 text-primary" />
                                    <span>Floor {p.floor}, {p.rack}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            onClick={() => handleCompleteRequest(req._id)}
                            className="w-full py-2.5 rounded-xl bg-primary text-zinc-950 font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all"
                          >
                            Mark Completed
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Tab 2: Inventory manager */}
              {activeTab === 'inventory' && (
                <motion.div
                  key="inventoryTab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    {/* CSV Upload */}
                    <form onSubmit={handleCsvUpload} className="flex items-center gap-3 w-full sm:w-auto glass p-2 rounded-xl border border-white/5">
                      <label className="flex items-center gap-2 cursor-pointer px-3 py-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-lg text-xs font-bold text-zinc-400 hover:text-zinc-200 transition-colors uppercase tracking-wider">
                        <FileSpreadsheet className="w-4 h-4 text-primary" />
                        <span>{csvFile ? csvFile.name.slice(0, 15) + '...' : 'Select CSV'}</span>
                        <input
                          type="file"
                          accept=".csv"
                          className="hidden"
                          onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={!csvFile || uploadingCsv}
                        className="py-2 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-850 text-xs font-black text-zinc-300 border border-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider flex items-center gap-2"
                      >
                        {uploadingCsv ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                        <span>Bulk Import</span>
                      </button>
                    </form>

                    {/* Media Quality Audit Filter */}
                    <div className="flex bg-zinc-950 border border-zinc-850 rounded-xl p-1 text-xs font-bold uppercase tracking-wider shrink-0 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => setAuditFilter('All')}
                        className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${auditFilter === 'All' ? 'bg-zinc-800 text-primary font-black' : 'text-zinc-400 hover:text-zinc-200'}`}
                      >
                        All ({products.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuditFilter('Alerts')}
                        className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${auditFilter === 'Alerts' ? 'bg-rose-950/40 text-rose-400 border border-rose-500/10 font-black' : 'text-zinc-400 hover:text-zinc-200'}`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                        <span>Media Alerts ({products.filter(p => !p.images || p.images.length < 8).length})</span>
                      </button>
                    </div>

                    <button
                      onClick={handleAddNewClick}
                      className="w-full sm:w-auto py-3 px-5 rounded-xl gold-gradient-bg text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shrink-0"
                    >
                      <Plus className="w-4.5 h-4.5" />
                      <span>Add New Garment</span>
                    </button>
                  </div>

                  {/* Table listing */}
                  <div className="glass-burgundy-premium rounded-2xl overflow-hidden shadow-lg">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 bg-zinc-900/40 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                            <th className="py-4 px-6">Apparel Style</th>
                            <th className="py-4 px-6">Fabric / Specs</th>
                            <th className="py-4 px-6">Stock</th>
                            <th className="py-4 px-6">Location Maps</th>
                            <th className="py-4 px-6">Price</th>
                            <th className="py-4 px-6 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm font-semibold">
                          {products.filter(p => {
                            if (auditFilter === 'Alerts') {
                              return !p.images || p.images.length < 8;
                            }
                            return true;
                          }).map((p) => {
                            const isLow = p.stock <= 5;
                            return (
                              <tr key={p._id} className="hover:bg-white/2 transition-colors">
                                <td className="py-4 px-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-10 shrink-0 rounded overflow-hidden bg-zinc-900">
                                      <ImageWithFallback
                                        src={p.images?.[0]}
                                        alt={p.name}
                                        fallbackText={p.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <p className="font-bold text-zinc-200">{p.name}</p>
                                        {!p.images || p.images.length === 0 ? (
                                          <span className="px-1.5 py-0.5 rounded bg-rose-950/60 border border-rose-500/20 text-[7px] font-black text-rose-400 uppercase tracking-wider animate-pulse">
                                            No Images
                                          </span>
                                        ) : p.images.length < 8 ? (
                                          <span className="px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-500/20 text-[7px] font-black text-amber-400 uppercase tracking-wider">
                                            Incomplete ({p.images.length}/8)
                                          </span>
                                        ) : null}
                                      </div>
                                      <p className="text-[10px] text-zinc-500 uppercase mt-0.5">
                                        {p.brand} | {p.category} | {p.type}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-4 px-6 text-zinc-400">
                                  <p className="text-xs font-bold text-zinc-300">{p.fabric}</p>
                                  <p className="text-[9px] text-zinc-500 uppercase mt-0.5">
                                    {p.fitType} | {p.sleeveType} | {p.occasion}
                                  </p>
                                </td>
                                <td className="py-4 px-6">
                                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                                    isLow ? 'bg-rose-950/40 text-rose-400 border border-rose-500/10' : 'bg-zinc-800 text-zinc-300'
                                  }`}>
                                    {p.stock} units
                                  </span>
                                </td>
                                <td className="py-4 px-6 text-zinc-400 text-xs">
                                  Floor {p.floor}, {p.rack}
                                </td>
                                <td className="py-4 px-6 text-zinc-250">₹{p.price}</td>
                                <td className="py-4 px-6 text-right">
                                  <div className="flex gap-2 justify-end">
                                    <button
                                      onClick={() => handleEditClick(p)}
                                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-primary transition-colors shadow"
                                    >
                                      <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProduct(p._id)}
                                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-rose-400 transition-colors shadow"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 3: Analytics */}
              {activeTab === 'analytics' && (
                <motion.div
                  key="analyticsTab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid md:grid-cols-2 gap-8"
                >
                  <div className="glass-burgundy-premium rounded-2xl p-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Stock Distribution by category</h4>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-4 justify-center mt-4 text-[10px] font-bold">
                      {pieData.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                          <span className="text-zinc-400 uppercase">{item.name} ({item.value})</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-burgundy-premium rounded-2xl p-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Service Operations History</h4>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            { name: 'Pending Calls', count: pendingRequestsList.length },
                            { name: 'Completed Today', count: completedRequestsList.length }
                          ]}
                          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="name" stroke="#52525b" />
                          <YAxis stroke="#52525b" />
                          <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }} />
                          <Bar dataKey="count" fill="#d4af37" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        )}

      </div>

      {/* Modal: Product configuration Add/Edit Form */}
      <AnimatePresence>
        {showAddEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative my-10"
            >
              <button
                onClick={() => setShowAddEditModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-extrabold flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <span>{editingProduct ? 'Edit Showroom Product' : 'Add New Showroom Product'}</span>
              </h3>

              <form onSubmit={handleProductSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Garment Name *</label>
                  <input
                    type="text" required
                    value={formName} onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 placeholder-zinc-650 focus:outline-none"
                    placeholder="e.g. Italian Cotton Blazer"
                  />
                </div>

                {/* Brand & Price */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Designer Brand</label>
                  <select
                    value={formBrand} onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Price (₹) *</label>
                  <input
                    type="number" required min={0}
                    value={formPrice} onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                    placeholder="e.g. 2999"
                  />
                </div>

                {/* Gender Category & Clothing Type */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Gender Collection</label>
                  <select
                    value={formCategory} onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                    <option value="Boys">Boys</option>
                    <option value="Girls">Girls</option>
                    <option value="Unisex">Unisex</option>
                    <option value="Ethnic Wear">Ethnic Wear</option>
                    <option value="Sportswear">Sportswear</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Clothing Category</label>
                  <select
                    value={formType} onChange={(e) => setFormType(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    <option value="Shirts">Shirts</option>
                    <option value="T-Shirts">T-Shirts</option>
                    <option value="Jeans">Jeans</option>
                    <option value="Trousers">Trousers</option>
                    <option value="Shorts">Shorts</option>
                    <option value="Hoodies">Hoodies</option>
                    <option value="Jackets">Jackets</option>
                    <option value="Coats">Coats</option>
                    <option value="Blazers">Blazers</option>
                    <option value="Sweaters">Sweaters</option>
                    <option value="Dresses">Dresses</option>
                    <option value="Sarees">Sarees</option>
                    <option value="Kurtas">Kurtas</option>
                    <option value="Kurtis">Kurtis</option>
                    <option value="Leggings">Leggings</option>
                    <option value="Skirts">Skirts</option>
                    <option value="Nightwear">Nightwear</option>
                    <option value="Activewear">Activewear</option>
                  </select>
                </div>

                {/* Fabric & Sleeve Type */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Fabric Type</label>
                  <select
                    value={formFabric} onChange={(e) => setFormFabric(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    <option value="Cotton">Cotton</option>
                    <option value="Silk">Silk</option>
                    <option value="Linen">Linen</option>
                    <option value="Polyester">Polyester</option>
                    <option value="Rayon">Rayon</option>
                    <option value="Denim">Denim</option>
                    <option value="Wool">Wool</option>
                    <option value="Velvet">Velvet</option>
                    <option value="Chiffon">Chiffon</option>
                    <option value="Georgette">Georgette</option>
                    <option value="Satin">Satin</option>
                    <option value="Khadi">Khadi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Sleeve Type</label>
                  <select
                    value={formSleeve} onChange={(e) => setFormSleeve(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {sleeveTypes.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Fit Type & Pattern Type */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Garment Fit</label>
                  <select
                    value={formFit} onChange={(e) => setFormFit(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {fitTypes.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Pattern Type</label>
                  <select
                    value={formPattern} onChange={(e) => setFormPattern(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {patternTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
                  </select>
                </div>

                {/* Occasion & Season */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Occasion</label>
                  <select
                    value={formOccasion} onChange={(e) => setFormOccasion(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {occasions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Season</label>
                  <select
                    value={formSeason} onChange={(e) => setFormSeason(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Offer Type & Discount Value */}
                <div>
                  <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 pl-1">Special Offer Rule</label>
                  <select
                    value={formDiscountType} onChange={(e) => setFormDiscountType(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  >
                    {discountTypes.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Discount Value (%)</label>
                  <input
                    type="number" min={0} max={100}
                    value={formDiscount} onChange={(e) => setFormDiscount(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                  />
                </div>

                {/* Sizes & Colors */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Sizes (comma-separated)</label>
                  <input
                    type="text"
                    value={formSizes} onChange={(e) => setFormSizes(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                    placeholder="S, M, L, XL"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Colors (comma-separated)</label>
                  <input
                    type="text"
                    value={formColors} onChange={(e) => setFormColors(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                    placeholder="Black, White, Blue"
                  />
                </div>

                {/* Stock & Coordinates */}
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Stock Quantity *</label>
                  <input
                    type="number" required min={0}
                    value={formStock} onChange={(e) => setFormStock(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                    placeholder="e.g. 20"
                  />
                </div>
                <div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1 pl-1">Rack</label>
                      <input
                        type="text" required
                        value={formRack} onChange={(e) => setFormRack(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs text-zinc-100 focus:outline-none"
                        placeholder="Rack A-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1 pl-1">Floor</label>
                      <input
                        type="number" required min={1}
                        value={formFloor} onChange={(e) => setFormFloor(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs text-zinc-100 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Flags checkboxes */}
                <div className="sm:col-span-2 flex gap-6 py-2 px-1">
                  <label className="flex items-center gap-2 text-xs font-bold text-zinc-350 uppercase cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formNewArrival} onChange={(e) => setFormNewArrival(e.target.checked)}
                      className="rounded bg-zinc-950 border-zinc-850 text-primary accent-primary w-4 h-4"
                    />
                    <span>New Arrival</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-zinc-355 uppercase cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formTrending} onChange={(e) => setFormTrending(e.target.checked)}
                      className="rounded bg-zinc-950 border-zinc-850 text-primary accent-primary w-4 h-4"
                    />
                    <span>Trending</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-zinc-350 uppercase cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formBestSeller} onChange={(e) => setFormBestSeller(e.target.checked)}
                      className="rounded bg-zinc-950 border-zinc-850 text-primary accent-primary w-4 h-4"
                    />
                    <span>Best Seller</span>
                  </label>
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 pl-1">Garment Description</label>
                  <textarea
                    value={formDescription} onChange={(e) => setFormDescription(e.target.value)}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 focus:outline-none"
                    placeholder="Washing instructions, fit guides..."
                  />
                </div>

                {/* Images Manager */}
                <div className="sm:col-span-2 border-t border-white/5 pt-4 mt-2">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-350 uppercase tracking-widest">Product Image Gallery *</h4>
                      <p className="text-[9px] text-zinc-550 uppercase">Configure up to 8 view URLs (Front, Back, Side, Zoom, Close-up, Model, Folded, Lifestyle)</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAutoGenerateImages}
                      className="px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-[9px] font-black text-primary hover:bg-primary/20 transition-all uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      <span>Auto-Generate 8 Views</span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
                    {formImages.map((imgUrl, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <div className="w-9 h-11 shrink-0 rounded bg-zinc-950 border border-zinc-850 overflow-hidden">
                          {imgUrl ? (
                            <img src={imgUrl} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" onError={(e) => { (e.target as any).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%2352525b" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' }} />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-650 text-[8px] uppercase">Empty</div>
                          )}
                        </div>
                        <input
                          type="text"
                          value={imgUrl}
                          onChange={(e) => {
                            const newImages = [...formImages];
                            newImages[idx] = e.target.value;
                            setFormImages(newImages);
                          }}
                          className="flex-grow bg-zinc-950 border border-zinc-850 rounded-xl py-1.5 px-3 text-xs text-zinc-300 placeholder-zinc-700 focus:outline-none"
                          placeholder={`Image URL for View ${idx + 1}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newImages = formImages.filter((_, i) => i !== idx);
                            setFormImages(newImages);
                          }}
                          className="p-2 text-rose-500 hover:text-rose-400 bg-rose-950/10 hover:bg-rose-950/30 rounded-lg transition-colors border border-rose-900/10 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setFormImages([...formImages, ''])}
                    className="mt-3 text-[10px] font-bold text-zinc-400 hover:text-primary transition-colors flex items-center gap-1 uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Image URL</span>
                  </button>
                </div>

                <div className="sm:col-span-2 flex gap-3 justify-end pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowAddEditModal(false)}
                    className="px-4 py-2.5 text-xs uppercase font-bold text-zinc-400 hover:text-zinc-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs uppercase font-black bg-primary text-zinc-950 rounded-xl hover:opacity-90"
                  >
                    {editingProduct ? 'Save Changes' : 'Register Product'}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
